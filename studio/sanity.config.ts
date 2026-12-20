import { documentInternationalization } from "@sanity/document-internationalization";
import { frFRLocale } from "@sanity/locale-fr-fr";
import { defineConfig } from "sanity";
import { internationalizedArray } from "sanity-plugin-internationalized-array";
import { structureTool } from "sanity/structure";
import { languages, singletonTypes, translatedTypes } from "./lib/languages";
import { schemaTypes } from "./schemaTypes";
import { structure } from "./structure";

const supportedLanguages = languages.map(({ id, title }) => ({ id, title }));
const singletonActions = ["publish", "discardChanges", "restore"];

export default defineConfig({
  name: "default",
  title: "Stéphania Tigri",
  projectId: "dt09oxml",
  dataset: "production",

  plugins: [
    structureTool({ title: "Contenus", structure }),
    documentInternationalization({
      supportedLanguages,
      schemaTypes: translatedTypes,
    }),
    internationalizedArray({
      languages: supportedLanguages,
      defaultLanguages: supportedLanguages.map(({ id }) => id),
      fieldTypes: ["string", "text", "richText"],
      languageDisplay: "titleOnly",
      buttonAddAll: false,
    }),
    frFRLocale(),
  ],

  // Interface du Studio en français uniquement
  i18n: {
    locales: (prev) => prev.filter(({ id }) => id === "fr-FR"),
  },

  // Publications groupées ou programmées : inutiles ici
  releases: { enabled: false },
  scheduledDrafts: { enabled: false },

  schema: { types: schemaTypes },

  document: {
    // Le bouton « Créer » général ne propose ni les documents uniques, ni les
    // modèles sans langue : un article sans langue n'apparaîtrait nulle part.
    newDocumentOptions: (prev) =>
      prev.filter(
        ({ templateId }) =>
          ![...singletonTypes, ...translatedTypes, "translation.metadata"].includes(
            templateId,
          ),
      ),
    actions: (prev, { schemaType }) =>
      singletonTypes.includes(schemaType)
        ? prev.filter(({ action }) => action && singletonActions.includes(action))
        : prev,
  },
});
