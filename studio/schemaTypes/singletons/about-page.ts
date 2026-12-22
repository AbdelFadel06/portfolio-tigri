import { UserIcon } from "@sanity/icons/User";
import { defineArrayMember, defineField, defineType } from "sanity";
import { localizedRichText, localizedString } from "../fields";

type LocalizedValue = { language?: string; value?: string }[] | undefined;
const french = (items: LocalizedValue) =>
  items?.find((item) => item.language === "fr")?.value;

export const aboutPage = defineType({
  name: "aboutPage",
  title: "À propos de moi",
  type: "document",
  icon: UserIcon,
  groups: [
    { name: "intro", title: "Présentation", default: true },
    { name: "skills", title: "Compétences" },
    { name: "seo", title: "Référencement" },
  ],
  fields: [
    localizedRichText({
      name: "presentation",
      title: "Présentation",
      required: true,
      group: "intro",
    }),
    defineField({
      name: "skills",
      title: "Mes compétences",
      description:
        "Une compétence par ligne. Glissez pour réordonner. Les domaines d'intervention affichés sur cette page sont ceux de l'accueil (rubrique Accueil).",
      type: "array",
      group: "skills",
      of: [
        defineArrayMember({
          name: "skill",
          title: "Compétence",
          type: "object",
          fields: [localizedString({ name: "name", title: "Nom", required: true })],
          preview: {
            select: { name: "name" },
            prepare: ({ name }) => ({ title: french(name) ?? "Compétence" }),
          },
        }),
      ],
    }),
    defineField({
      name: "seo",
      title: "Référencement (Google)",
      type: "localizedSeo",
      group: "seo",
    }),
  ],
  preview: { prepare: () => ({ title: "À propos de moi" }) },
});
