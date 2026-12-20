import { BookIcon } from "@sanity/icons/Book";
import { defineField, defineType } from "sanity";
import { languageField } from "../fields";

const kinds = [
  { title: "Politique de confidentialité", value: "privacy" },
  { title: "Mentions légales", value: "legalNotice" },
];

export const legalPage = defineType({
  name: "legalPage",
  title: "Page légale",
  type: "document",
  icon: BookIcon,
  fields: [
    languageField,
    // L'adresse de ces pages est fixe dans le site : le type remplace le slug
    defineField({
      name: "kind",
      title: "Quelle page ?",
      type: "string",
      options: { list: kinds, layout: "radio" },
      validation: (rule) => rule.required().error("Choisissez la page."),
    }),
    defineField({
      name: "title",
      title: "Titre",
      type: "string",
      validation: (rule) => rule.required().error("Le titre est obligatoire."),
    }),
    defineField({
      name: "updatedAt",
      title: "Dernière mise à jour",
      type: "date",
      options: { dateFormat: "DD/MM/YYYY" },
    }),
    defineField({
      name: "body",
      title: "Texte",
      type: "richText",
      validation: (rule) => rule.required().error("Le texte est obligatoire."),
    }),
    defineField({ name: "seo", title: "Référencement (Google)", type: "seo" }),
  ],
  preview: {
    select: { title: "title", kind: "kind" },
    prepare: ({ title, kind }) => ({
      title,
      subtitle: kinds.find(({ value }) => value === kind)?.title,
    }),
  },
});
