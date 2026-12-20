import { defineField } from "sanity";
import { isUniqueForLanguage } from "../lib/slug";
import { englishAdvised, frenchRequired } from "../lib/validation";

type Options = {
  name: string;
  title: string;
  description?: string;
  required?: boolean;
  group?: string;
};

const localized =
  (type: string) =>
  ({ required = false, ...field }: Options) =>
    defineField({
      ...field,
      type,
      validation: (rule) =>
        required
          ? [rule.custom(frenchRequired), rule.custom(englishAdvised).warning()]
          : rule.custom(englishAdvised).warning(),
    });

/** Champs traduits : français et anglais côte à côte */
export const localizedString = localized("internationalizedArrayString");
export const localizedText = localized("internationalizedArrayText");
export const localizedRichText = localized("internationalizedArrayRichText");

/** Langue du document, remplie par le plugin de traduction */
export const languageField = defineField({
  name: "language",
  title: "Langue",
  type: "string",
  readOnly: true,
  hidden: true,
});

export const slugField = (group?: string) =>
  defineField({
    name: "slug",
    title: "Adresse de la page",
    description:
      "Cliquez sur « Générer » pour la créer à partir du titre. Évitez de la changer après la publication : les liens déjà partagés ne marcheraient plus.",
    type: "slug",
    group,
    options: {
      source: "title",
      maxLength: 96,
      isUnique: isUniqueForLanguage,
      // La traduction doit avoir sa propre adresse
      documentInternationalization: { exclude: true },
    } as { source: string; maxLength: number; isUnique: typeof isUniqueForLanguage },
    validation: (rule) =>
      rule.required().error("Cliquez sur « Générer » pour créer l'adresse."),
  });

export const enabledField = (initialValue = true) =>
  defineField({
    name: "enabled",
    title: "Afficher cette section",
    type: "boolean",
    initialValue,
  });
