"use server";

import { hasLocale } from "next-intl";
import { getTranslations } from "next-intl/server";
import { z } from "zod";
import { routing } from "@/i18n/routing";
import { sendEmailToOwner } from "@/lib/forms/email";
import { HONEYPOT_FIELD, TURNSTILE_FIELD, type FormState } from "@/lib/forms/state";
import { verifyTurnstile } from "@/lib/forms/turnstile";
import { getWriteClient } from "@/lib/sanity/write-client";

// Les messages sont des clés de traduction (Testimonials.errors.*)
const schema = z.object({
  name: z.string().trim().min(2, "name").max(100, "name"),
  role: z.string().trim().max(120, "tooLong"),
  organization: z.string().trim().max(120, "tooLong"),
  quote: z.string().trim().min(20, "quoteShort").max(1500, "quoteLong"),
  consent: z.literal("on", "consent"),
});
type ErrorKey = "name" | "tooLong" | "quoteShort" | "quoteLong" | "consent";

/** Enregistre le témoignage en brouillon : rien n'est publié sans validation. */
export async function submitTestimonial(
  requestedLocale: string,
  previous: FormState,
  data: FormData,
): Promise<FormState> {
  const locale = hasLocale(routing.locales, requestedLocale)
    ? requestedLocale
    : routing.defaultLocale;
  const t = await getTranslations({ locale, namespace: "Testimonials" });
  const attempt = (Number(previous?.attempt) || 0) + 1;
  const success: FormState = { status: "success", message: t("success"), attempt };

  // Un robot a rempli le champ invisible : on lui laisse croire que tout va bien
  if (data.get(HONEYPOT_FIELD)) return success;

  const values = Object.fromEntries(
    Object.keys(schema.shape).map((field) => {
      const value = data.get(field);
      return [field, typeof value === "string" ? value : ""];
    }),
  );
  const parsed = schema.safeParse(values);
  if (!parsed.success) {
    const errors: Record<string, string> = {};
    for (const { path, message } of parsed.error.issues) {
      errors[String(path[0])] ??= t(`errors.${message as ErrorKey}`);
    }
    return { status: "error", message: t("errors.form"), errors, values, attempt };
  }

  const fail = (key: "antiSpam" | "server"): FormState => ({
    status: "error",
    message: t(`errors.${key}`),
    values,
    attempt,
  });
  if (!(await verifyTurnstile(data.get(TURNSTILE_FIELD)))) return fail("antiSpam");

  const { name, role, organization, quote } = parsed.data;
  const sanity = getWriteClient();
  if (!sanity) return fail("server");
  try {
    await sanity.create({
      _id: `drafts.${crypto.randomUUID()}`,
      _type: "testimonial",
      name,
      ...(role && { role }),
      ...(organization && { organization }),
      originalLanguage: locale,
      quote,
    });
  } catch (error) {
    console.error("Testimonial could not be saved", error);
    return fail("server");
  }

  // Le témoignage est déjà enregistré : un e-mail manqué ne bloque pas le visiteur
  await sendEmailToOwner({
    subject: `Nouveau témoignage de ${name}`,
    text: [
      "Un nouveau témoignage attend votre validation.",
      "",
      `Nom : ${name}`,
      `Fonction : ${role || "non précisée"}`,
      `Structure : ${organization || "non précisée"}`,
      "",
      quote,
      "",
      "Pour le publier : ouvrez le Studio, rubrique Témoignages, relisez-le puis cliquez sur « Publier ».",
      "Pour le refuser : supprimez-le.",
    ].join("\n"),
  });

  return success;
}
