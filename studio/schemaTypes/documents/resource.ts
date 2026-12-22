import { DocumentPdfIcon } from "@sanity/icons/DocumentPdf";
import { defineField, defineType } from "sanity";
import { languageField, slugField } from "../fields";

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
      name: "category",
      title: "Type de publication",
      description:
        "Rapport, article, ouvrage… La liste se gère dans « Types de publications » : ajoutez-y un nouveau type si besoin. Peut rester vide.",
      type: "reference",
      to: [{ type: "resourceCategory" }],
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
      title: "Fichier (PDF ou autre document)",
      description:
        "Le bouton « Consulter » ouvre ce fichier directement. Tout fichier ajouté ici est public : n'ajoutez aucun document confidentiel.",
      type: "file",
      validation: (rule) =>
        rule.custom((file, context) => {
          const link = (context.document as { link?: string } | undefined)?.link;
          if (!file && !link) return "Ajoutez un fichier, ou un lien vers la publication.";
          return true;
        }),
    }),
    defineField({
      name: "link",
      title: "Ou lien vers la publication",
      description:
        "Pour une publication parue sur un autre site (revue, blog, LinkedIn…). Utilisé seulement s'il n'y a pas de fichier.",
      type: "url",
      validation: (rule) => rule.uri({ scheme: ["https", "http"] }).error("Collez une adresse complète, commençant par https://"),
    }),
    defineField({
      name: "publishedAt",
      title: "Date du document",
      type: "date",
      options: { dateFormat: "DD/MM/YYYY" },
      validation: (rule) => rule.required().error("La date est obligatoire."),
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
    select: { title: "title", type: "category.name", featured: "featured" },
    prepare: ({ title, type, featured }) => ({
      title,
      subtitle: [
        (type as { language?: string; value?: string }[] | undefined)?.find(
          (item) => item.language === "fr",
        )?.value,
        featured && "À la une",
      ]
        .filter(Boolean)
        .join(" · "),
    }),
  },
});
