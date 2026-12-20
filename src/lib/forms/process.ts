import "server-only";

import { hasLocale, type Locale } from "next-intl";
import { getTranslations } from "next-intl/server";
import type { z } from "zod";
import { routing } from "@/i18n/routing";
import { HONEYPOT_FIELD, TURNSTILE_FIELD, type FormState } from "./state";
import { verifyTurnstile } from "./turnstile";

type Options<Schema extends z.ZodObject> = {
  locale: Locale;
  previous: FormState;
  data: FormData;
  /** Les messages du schéma sont des clés de traduction */
  schema: Schema;
  translateError: (key: string) => string;
  successMessage: string;
  /** Renvoie false si l'envoi a échoué */
  send: (values: z.infer<Schema>) => Promise<boolean>;
};

/** La langue vient du navigateur : on ne lui fait pas confiance. */
export function toLocale(value: string): Locale {
  return hasLocale(routing.locales, value) ? value : routing.defaultLocale;
}

/** Étapes communes aux formulaires : champ piège, validation, anti-robot, envoi. */
export async function processForm<Schema extends z.ZodObject>({
  locale,
  previous,
  data,
  schema,
  translateError,
  successMessage,
  send,
}: Options<Schema>): Promise<FormState> {
  const t = await getTranslations({ locale, namespace: "Forms" });
  const attempt = (Number(previous?.attempt) || 0) + 1;
  const success: FormState = { status: "success", message: successMessage, attempt };

  // Un robot a rempli le champ invisible : on lui laisse croire que tout va bien
  if (data.get(HONEYPOT_FIELD)) return success;

  const values = Object.fromEntries(
    Object.keys(schema.shape).map((field) => {
      const value = data.get(field);
      return [field, typeof value === "string" ? value : ""];
    }),
  );
  const fail = (message: string, errors?: Record<string, string>): FormState => ({
    status: "error",
    message,
    errors,
    values,
    attempt,
  });

  const parsed = schema.safeParse(values);
  if (!parsed.success) {
    const errors: Record<string, string> = {};
    for (const { path, message } of parsed.error.issues) {
      errors[String(path[0])] ??= translateError(message);
    }
    return fail(t("invalid"), errors);
  }

  if (!(await verifyTurnstile(data.get(TURNSTILE_FIELD)))) return fail(t("antiSpam"));
  return (await send(parsed.data)) ? success : fail(t("server"));
}
