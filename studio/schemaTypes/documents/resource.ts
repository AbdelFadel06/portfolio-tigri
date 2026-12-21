import { DocumentPdfIcon } from "@sanity/icons/DocumentPdf";
import { defineField, defineType } from "sanity";
import { languageField, slugField } from "../fields";

export const resourceTypes = [
  { title: "Rapport", value: "report" },
  { title: "Article", value: "article" },
  { title: "Guide méthodologique", value: "guide" },
  { title: "Support de présentation", value: "presentation" },
  { title: "Autre", value: "other" },
];

export const resource = defineType({
  name: "resource",
  title: "Publication ou ressource",
  type: "document",
  icon: DocumentPdfIcon,
  fields: [
    languageField,
    defineField({
      name: "title",
      title: "Titre",
      type: "string",
      validation: (rule) => rule.required().error("Le titre est obligatoire."),
    }),
    slugField(),
    defineField({
      name: "resourceType",
      title: "Type de document",
      type: "string",
      options: { list: resourceTypes },
      validation: (rule) => rule.required().error("Choisissez un type."),
    }),
    defineField({
      name: "summary",
      title: "Résumé",
      type: "text",
      rows: 3,
      validation: (rule) =>
        rule.max(300).warning("Un résumé de moins de 300 caractères se lit mieux."),
    }),
    defineField({
      name: "file",
      title: "Fichier",
      description:
        "Tout fichier ajouté ici est public, même si le téléchargement est désactivé. N'ajoutez aucun document confidentiel. Le format et la taille s'affichent automatiquement.",
      type: "file",
      validation: (rule) =>
        rule.required().error("Ajoutez un fichier.").assetRequired(),
    }),
    defineField({
      name: "publishedAt",
      title: "Date du document",
      type: "date",
      options: { dateFormat: "DD/MM/YYYY" },
      validation: (rule) => rule.required().error("La date est obligatoire."),
    }),
    defineField({
      name: "downloadable",
      title: "Autoriser le téléchargement",
      description:
        "Activé : les visiteurs peuvent consulter et télécharger le document. Désactivé : consultation seulement (pas de bouton « Télécharger »). Cela ne protège pas un document confidentiel.",
      type: "boolean",
      initialValue: true,
    }),
    defineField({
      name: "featured",
      title: "À la une",
      description: "Affiche ce document sur la page d'accueil (3 au maximum).",
      type: "boolean",
      initialValue: false,
    }),
  ],
  preview: {
    select: { title: "title", type: "resourceType", featured: "featured" },
    prepare: ({ title, type, featured }) => ({
      title,
      subtitle: [
        resourceTypes.find(({ value }) => value === type)?.title,
        featured && "À la une",
      ]
        .filter(Boolean)
        .join(" · "),
    }),
  },
});
