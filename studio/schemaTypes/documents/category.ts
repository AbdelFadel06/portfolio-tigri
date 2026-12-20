import { TagIcon } from "@sanity/icons/Tag";
import { defineField, defineType } from "sanity";
import { languages } from "../../lib/languages";
import { localizedString } from "../fields";

type LocalizedName = { language?: string; value?: string }[];

export const category = defineType({
  name: "category",
  title: "Catégorie",
  type: "document",
  icon: TagIcon,
  fields: [
    localizedString({
      name: "name",
      title: "Nom",
      description: "Par exemple : Mission, Atelier, Réflexion.",
      required: true,
    }),
    defineField({
      name: "slug",
      title: "Adresse de la page",
      description:
        "Cliquez sur « Générer » pour chaque langue, après avoir rempli le nom.",
      type: "object",
      fields: languages.map(({ id, title }) =>
        defineField({
          name: id,
          title,
          type: "slug",
          options: {
            maxLength: 60,
            source: (doc) =>
              (doc.name as LocalizedName | undefined)?.find(
                (item) => item.language === id,
              )?.value ?? "",
          },
          validation: (rule) =>
            id === "fr"
              ? rule.required().error("Cliquez sur « Générer ».")
              : rule.required().warning("Pensez à générer l'adresse en anglais."),
        }),
      ),
      validation: (rule) =>
        rule.required().error("Générez l'adresse de la page."),
    }),
  ],
  preview: {
    select: { name: "name" },
    prepare: ({ name }) => {
      const value = (language: string) =>
        (name as LocalizedName | undefined)?.find(
          (item) => item.language === language,
        )?.value;
      return { title: value("fr") ?? "Sans nom", subtitle: value("en") };
    },
  },
});
