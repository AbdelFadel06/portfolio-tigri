import { DocumentTextIcon } from "@sanity/icons/DocumentText";
import { defineArrayMember, defineField, defineType } from "sanity";
import { languageField, slugField } from "../fields";

export const post = defineType({
  name: "post",
  title: "Actualité",
  type: "document",
  icon: DocumentTextIcon,
  groups: [
    { name: "content", title: "Contenu", default: true },
    { name: "media", title: "Photos et documents" },
    { name: "seo", title: "Référencement" },
  ],
  fields: [
    languageField,
    defineField({
      name: "title",
      title: "Titre",
      type: "string",
      group: "content",
      validation: (rule) => rule.required().error("Le titre est obligatoire."),
    }),
    slugField("content"),
    defineField({
      name: "publishedAt",
      title: "Date",
      description: "Les actualités les plus récentes s'affichent en premier.",
      type: "date",
      group: "content",
      options: { dateFormat: "DD/MM/YYYY" },
      initialValue: () => new Date().toISOString().slice(0, 10),
      validation: (rule) => rule.required().error("La date est obligatoire."),
    }),
    defineField({
      name: "category",
      title: "Catégorie",
      type: "reference",
      to: [{ type: "category" }],
      group: "content",
      validation: (rule) => rule.required().error("Choisissez une catégorie."),
    }),
    defineField({
      name: "excerpt",
      title: "Résumé",
      description: "Une ou deux phrases qui donnent envie de lire la suite.",
      type: "text",
      rows: 3,
      group: "content",
      validation: (rule) => [
        rule.required().error("Le résumé est obligatoire."),
        rule.max(200).warning("Un résumé de moins de 200 caractères se lit mieux."),
      ],
    }),
    defineField({
      name: "body",
      title: "Texte",
      type: "richText",
      group: "content",
      validation: (rule) => rule.required().error("Le texte est obligatoire."),
    }),
    defineField({
      name: "coverImage",
      title: "Photo principale",
      description:
        "Vérifiez que les personnes photographiées ont donné leur accord.",
      type: "imageWithAlt",
      group: "media",
    }),
    defineField({
      name: "gallery",
      title: "Autres photos",
      type: "array",
      of: [defineArrayMember({ type: "imageWithAlt" })],
      options: { layout: "grid" },
      group: "media",
    }),
    defineField({
      name: "attachments",
      title: "Documents joints",
      type: "array",
      group: "media",
      of: [
        defineArrayMember({
          name: "attachment",
          title: "Document",
          type: "object",
          fields: [
            defineField({
              name: "title",
              title: "Titre du document",
              type: "string",
              validation: (rule) =>
                rule.required().error("Le titre est obligatoire."),
            }),
            defineField({
              name: "file",
              title: "Fichier",
              description:
                "Tout fichier ajouté ici est public. N'ajoutez aucun document confidentiel.",
              type: "file",
              validation: (rule) =>
                rule.required().error("Ajoutez un fichier.").assetRequired(),
            }),
          ],
          preview: { select: { title: "title" } },
        }),
      ],
    }),
    defineField({
      name: "seo",
      title: "Référencement (Google)",
      type: "seo",
      group: "seo",
    }),
  ],
  orderings: [
    {
      name: "publishedAtDesc",
      title: "Plus récentes d'abord",
      by: [{ field: "publishedAt", direction: "desc" }],
    },
  ],
  preview: {
    select: { title: "title", date: "publishedAt", media: "coverImage" },
    prepare: ({ title, date, media }) => ({
      title,
      subtitle: date?.split("-").reverse().join("/"),
      media,
    }),
  },
});
