import { defineField, defineType } from "sanity";
import { localizedString, localizedText } from "../fields";

const titleHelp =
  "Titre affiché dans Google. Laissez vide pour utiliser le titre de la page.";
const descriptionHelp =
  "Une ou deux phrases affichées dans Google. Longueur conseillée : 50 à 160 caractères.";
const imageField = defineField({
  name: "image",
  title: "Image de partage",
  description:
    "Image affichée quand la page est partagée sur WhatsApp, LinkedIn ou Facebook.",
  type: "image",
  options: { hotspot: true },
});

/** Pour les documents rédigés dans une seule langue */
export const seo = defineType({
  name: "seo",
  title: "Référencement (Google)",
  type: "object",
  fields: [
    defineField({
      name: "title",
      title: "Titre",
      description: titleHelp,
      type: "string",
      validation: (rule) =>
        rule.max(60).warning("Google coupe les titres de plus de 60 caractères."),
    }),
    defineField({
      name: "description",
      title: "Description",
      description: descriptionHelp,
      type: "text",
      rows: 3,
      validation: (rule) =>
        rule
          .min(50)
          .max(160)
          .warning("Longueur conseillée : entre 50 et 160 caractères."),
    }),
    imageField,
  ],
});

/** Pour les documents dont les champs sont traduits */
export const localizedSeo = defineType({
  name: "localizedSeo",
  title: "Référencement (Google)",
  type: "object",
  fields: [
    localizedString({ name: "title", title: "Titre", description: titleHelp }),
    {
      ...localizedText({
        name: "description",
        title: "Description",
        description: descriptionHelp,
      }),
      validation: (rule) =>
        rule
          .custom((items) => {
            const wrong = (
              (items ?? []) as { _key: string; value?: string }[]
            ).filter(
              ({ value }) => value && (value.length < 50 || value.length > 160),
            );
            return wrong.length === 0
              ? true
              : wrong.map(({ _key }) => ({
                  message: "Longueur conseillée : entre 50 et 160 caractères.",
                  path: [{ _key }, "value"],
                }));
          })
          .warning(),
    },
    imageField,
  ],
});
