import { CogIcon } from "@sanity/icons/Cog";
import { defineField, defineType } from "sanity";
import { localizedString } from "../fields";

const menuItems = [
  { name: "about", title: "À propos" },
  { name: "news", title: "Actualités" },
  { name: "resources", title: "Ressources" },
  {
    name: "testimonials",
    title: "Témoignages",
    description: "Toujours masqué tant qu'aucun témoignage n'est publié.",
  },
];

export const siteSettings = defineType({
  name: "siteSettings",
  title: "Réglages du site",
  type: "document",
  icon: CogIcon,
  groups: [
    { name: "identity", title: "Identité", default: true },
    { name: "menu", title: "Menu" },
    { name: "seo", title: "Référencement" },
  ],
  fields: [
    defineField({
      name: "name",
      title: "Nom",
      type: "string",
      group: "identity",
      initialValue: "Stéphania Tigri",
      validation: (rule) => rule.required().error("Le nom est obligatoire."),
    }),
    localizedString({
      name: "jobTitle",
      title: "Titre professionnel",
      description:
        "Affiché sous votre nom sur l'accueil et dans le sceau rond. Séparez les parties par « | », par exemple : Gestion de projets | Suivi & évaluation.",
      required: true,
      group: "identity",
    }),
    defineField({
      name: "photo",
      title: "Photo professionnelle",
      description: "Affichée en haut de la page d'accueil.",
      type: "localizedImage",
      group: "identity",
    }),
    defineField({
      name: "linkedinUrl",
      title: "Adresse de votre page LinkedIn",
      type: "url",
      group: "identity",
      validation: (rule) => rule.uri({ scheme: ["https"] }),
    }),
    defineField({
      name: "facebookUrl",
      title: "Adresse de votre page Facebook (facultatif)",
      type: "url",
      group: "identity",
      validation: (rule) => rule.uri({ scheme: ["https"] }),
    }),
    defineField({
      name: "menu",
      title: "Pages affichées dans le menu",
      description: "Accueil et Contact sont toujours affichés.",
      type: "object",
      group: "menu",
      fields: menuItems.map((item) =>
        defineField({ ...item, type: "boolean", initialValue: true }),
      ),
    }),
    defineField({
      name: "defaultSeo",
      title: "Référencement par défaut",
      description: "Utilisé pour les pages qui n'ont pas leur propre texte.",
      type: "localizedSeo",
      group: "seo",
    }),
  ],
  preview: { prepare: () => ({ title: "Réglages du site" }) },
});
