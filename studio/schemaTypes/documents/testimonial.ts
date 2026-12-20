import { CommentIcon } from "@sanity/icons/Comment";
import { defineField, defineType } from "sanity";
import { languages } from "../../lib/languages";

export const testimonial = defineType({
  name: "testimonial",
  title: "Témoignage",
  type: "document",
  icon: CommentIcon,
  fields: [
    defineField({
      name: "name",
      title: "Nom et prénom",
      type: "string",
      validation: (rule) => rule.required().error("Le nom est obligatoire."),
    }),
    defineField({ name: "role", title: "Fonction", type: "string" }),
    defineField({ name: "organization", title: "Structure", type: "string" }),
    defineField({
      name: "photo",
      title: "Photo (facultatif)",
      description:
        "Avec l'accord de la personne. Son nom sert de description à l'image.",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({
      name: "originalLanguage",
      title: "Langue du témoignage",
      type: "string",
      options: {
        list: languages.map(({ id, title }) => ({ title, value: id })),
        layout: "radio",
        direction: "horizontal",
      },
      initialValue: "fr",
      validation: (rule) => rule.required().error("Choisissez la langue."),
    }),
    defineField({
      name: "quote",
      title: "Témoignage",
      type: "text",
      rows: 6,
      validation: (rule) =>
        rule.required().error("Le témoignage est obligatoire."),
    }),
    defineField({
      name: "translatedQuote",
      title: "Traduction dans l'autre langue (facultatif)",
      description:
        "Sans traduction, le témoignage s'affiche dans sa langue d'origine.",
      type: "text",
      rows: 6,
    }),
  ],
  preview: {
    select: {
      title: "name",
      role: "role",
      organization: "organization",
      media: "photo",
    },
    prepare: ({ title, role, organization, media }) => ({
      title,
      subtitle: [role, organization].filter(Boolean).join(", "),
      media,
    }),
  },
});
