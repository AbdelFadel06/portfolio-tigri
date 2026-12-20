"use server";

import { getTranslations } from "next-intl/server";
import { z } from "zod";
import { sendEmailToOwner } from "@/lib/forms/email";
import { processForm, toLocale } from "@/lib/forms/process";
import type { FormState } from "@/lib/forms/state";

// Les messages sont des clés de traduction (Contact.errors.*)
const schema = z.object({
  lastName: z.string().trim().min(1, "lastName").max(80, "lastName"),
  firstName: z.string().trim().min(1, "firstName").max(80, "firstName"),
  email: z.string().trim().max(254, "email").pipe(z.email("email")),
  subject: z.string().trim().max(150, "subject"),
  message: z.string().trim().min(10, "messageShort").max(5000, "messageLong"),
});
type ErrorKey =
  | "lastName"
  | "firstName"
  | "email"
  | "subject"
  | "messageShort"
  | "messageLong";

/** Transmet le message à Stéphania ; elle répond directement au visiteur. */
export async function submitContact(
  requestedLocale: string,
  previous: FormState,
  data: FormData,
): Promise<FormState> {
  const locale = toLocale(requestedLocale);
  const t = await getTranslations({ locale, namespace: "Contact" });

  return processForm({
    locale,
    previous,
    data,
    schema,
    translateError: (key) => t(`errors.${key as ErrorKey}`),
    successMessage: t("success"),
    send: ({ lastName, firstName, email, subject, message }) =>
      sendEmailToOwner({
        subject: `Message du site : ${subject || `${firstName} ${lastName}`}`,
        replyTo: email,
        text: [
          `Nom : ${lastName}`,
          `Prénom : ${firstName}`,
          `E-mail : ${email}`,
          `Objet : ${subject || "non précisé"}`,
          `Langue du site : ${locale === "fr" ? "français" : "anglais"}`,
          "",
          message,
          "",
          "---",
          `Message envoyé depuis le formulaire de contact. « Répondre » écrit directement à ${email}.`,
        ].join("\n"),
      }),
  });
}
