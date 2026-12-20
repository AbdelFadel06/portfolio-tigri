import { UserIcon } from "@sanity/icons/User";
import { defineArrayMember, defineField, defineType } from "sanity";
import { languages } from "../../lib/languages";
import { localizedRichText, localizedString, localizedText } from "../fields";

type LocalizedValue = { language?: string; value?: string }[] | undefined;
const french = (items: LocalizedValue) =>
  items?.find((item) => item.language === "fr")?.value;

export const aboutPage = defineType({
  name: "aboutPage",
  title: "À propos",
  type: "document",
  icon: UserIcon,
  groups: [
    { name: "intro", title: "Présentation", default: true },
    { name: "career", title: "Parcours" },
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
      name: "cv",
      title: "CV en PDF (facultatif)",
      description:
        "Ce fichier est public : retirez votre adresse, votre téléphone et votre e-mail personnels.",
      type: "object",
      group: "intro",
      fields: languages.map(({ id, title }) =>
        defineField({
          name: id,
          title,
          type: "file",
          options: { accept: "application/pdf" },
        }),
      ),
    }),
    defineField({
      name: "timeline",
      title: "Étapes du parcours",
      description: "De la plus récente à la plus ancienne. Glissez pour réordonner.",
      type: "array",
      group: "career",
      of: [
        defineArrayMember({
          name: "timelineItem",
          title: "Étape",
          type: "object",
          fields: [
            localizedString({
              name: "period",
              title: "Période",
              description: "Par exemple : 2021 - 2024, ou Depuis 2024.",
              required: true,
            }),
            localizedString({ name: "title", title: "Poste ou mission", required: true }),
            defineField({ name: "organization", title: "Structure", type: "string" }),
            localizedText({ name: "description", title: "Description (facultatif)" }),
          ],
          preview: {
            select: { title: "title", period: "period", organization: "organization" },
            prepare: ({ title, period, organization }) => ({
              title: french(title) ?? "Étape",
              subtitle: [french(period), organization].filter(Boolean).join(" · "),
            }),
          },
        }),
      ],
    }),
    defineField({
      name: "education",
      title: "Formations",
      type: "array",
      group: "career",
      of: [
        defineArrayMember({
          name: "educationItem",
          title: "Formation",
          type: "object",
          fields: [
            defineField({ name: "year", title: "Année", type: "string" }),
            localizedString({ name: "title", title: "Diplôme ou formation", required: true }),
            defineField({ name: "school", title: "Établissement", type: "string" }),
          ],
          preview: {
            select: { title: "title", year: "year", school: "school" },
            prepare: ({ title, year, school }) => ({
              title: french(title) ?? "Formation",
              subtitle: [year, school].filter(Boolean).join(" · "),
            }),
          },
        }),
      ],
    }),
    defineField({
      name: "skills",
      title: "Compétences",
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
  preview: { prepare: () => ({ title: "À propos" }) },
});
