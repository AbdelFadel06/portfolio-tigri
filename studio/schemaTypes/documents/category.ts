import { TagIcon } from "@sanity/icons/Tag";
import { defineField, defineType } from "sanity";
import { languages } from "../../lib/languages";
import { localizedString } from "../fields";

type LocalizedName = { language?: string; value?: string }[];

/** Liste de classement gérée dans le Studio : un nom et une adresse par langue. */
const taxonomy = ({
  name,
  title,
  icon,
  examples,
}: {
  name: string;
  title: string;
  icon: typeof TagIcon;
  examples: string;
}) =>
  defineType({
    name,
    title,
    type: "document",
    icon,
    fields: [
      localizedString({
        name: "name",
        title: "Nom",
        description: `Par exemple : ${examples}.`,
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

export const category = taxonomy({
  name: "category",
  title: "Catégorie",
  icon: TagIcon,
  examples: "Mission, Atelier, Réflexion",
});

export const resourceCategory = taxonomy({
  name: "resourceCategory",
  title: "Type de publication",
  icon: TagIcon,
  examples: "Rapport, Article, Ouvrage, Note de synthèse, Étude",
});
