"use server";

import { getTranslations } from "next-intl/server";
import { z } from "zod";
import { sendEmailToOwner } from "@/lib/forms/email";
import { processForm, toLocale } from "@/lib/forms/process";
import type { FormState } from "@/lib/forms/state";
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
  const locale = toLocale(requestedLocale);
  const t = await getTranslations({ locale, namespace: "Testimonials" });

  return processForm({
    locale,
    previous,
    data,
    schema,
    translateError: (key) => t(`errors.${key as ErrorKey}`),
    successMessage: t("success"),
    send: async ({ name, role, organization, quote }) => {
      const sanity = getWriteClient();
      if (!sanity) return false;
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
        return false;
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
      return true;
    },
  });
}
