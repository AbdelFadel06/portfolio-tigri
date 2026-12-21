import { HomeIcon } from "@sanity/icons/Home";
import { defineArrayMember, defineField, defineType } from "sanity";
import { enabledField, localizedString, localizedText } from "../fields";

type LocalizedValue = { language?: string; value?: string }[] | undefined;
const french = (items: LocalizedValue) =>
  items?.find((item) => item.language === "fr")?.value;

const section = (
  name: string,
  title: string,
  fields: ReturnType<typeof defineField>[],
  { enabled = true, description }: { enabled?: boolean; description?: string } = {},
) =>
  defineField({
    name,
    title,
    description,
    type: "object",
    options: { collapsible: true, collapsed: true },
    fields: [enabledField(enabled), ...fields],
  });

const sectionTitle = () =>
  localizedString({ name: "title", title: "Titre de la section" });

export const homePage = defineType({
  name: "homePage",
  title: "Accueil",
  type: "document",
  icon: HomeIcon,
  fields: [
    section(
      "hero",
      "1. Présentation",
      [
        localizedString({
          name: "welcome",
          title: "Formule d'accueil",
          description: "Par exemple : Bienvenue sur mon espace professionnel.",
        }),
        localizedText({
          name: "intro",
          title: "Courte présentation",
          description:
            "Deux ou trois phrases sur votre parcours et vos compétences.",
        }),
        defineField({
          name: "photoStyle",
          title: "Présentation de la photo",
          type: "string",
          initialValue: "circle",
          options: {
            layout: "radio",
            list: [
              { title: "Cercle (la tête dépasse du rond)", value: "circle" },
              { title: "Médaillon (rond suspendu à une bande)", value: "arch" },
            ],
          },
        }),
        defineField({
          name: "bottomCorners",
          title: "Coins arrondis en bas du bandeau vert",
          type: "string",
          initialValue: "both",
          options: {
            layout: "radio",
            list: [
              { title: "Les deux", value: "both" },
              { title: "À gauche", value: "left" },
              { title: "À droite", value: "right" },
              { title: "Aucun", value: "none" },
            ],
          },
        }),
      ],
      {
        description:
          "Votre nom, votre titre et votre photo se changent dans « Réglages du site ».",
      },
    ),
    section("expertise", "2. Domaines d'expertise", [
      sectionTitle(),
      defineField({
        name: "items",
        title: "Domaines",
        description: "Trois ou quatre domaines.",
        type: "array",
        validation: (rule) => rule.max(4).error("Quatre domaines au maximum."),
        of: [
          defineArrayMember({
            name: "expertiseItem",
            title: "Domaine",
            type: "object",
            fields: [
              defineField({
                name: "icon",
                title: "Icône",
                type: "string",
                options: {
                  list: [
                    { title: "Projet", value: "project" },
                    { title: "Graphique", value: "chart" },
                    { title: "Équipe", value: "people" },
                    { title: "Formation", value: "training" },
                    { title: "Objectif", value: "target" },
                    { title: "Document", value: "document" },
                  ],
                },
                initialValue: "project",
              }),
              localizedString({ name: "title", title: "Titre", required: true }),
              localizedText({ name: "description", title: "Une phrase" }),
            ],
            preview: {
              select: { title: "title" },
              prepare: ({ title }) => ({ title: french(title) ?? "Domaine" }),
            },
          }),
        ],
      }),
    ]),
    section(
      "stats",
      "3. Quelques chiffres",
      [
        defineField({
          name: "items",
          title: "Chiffres",
          type: "array",
          validation: (rule) => rule.max(4).error("Quatre chiffres au maximum."),
          of: [
            defineArrayMember({
              name: "statItem",
              title: "Chiffre",
              type: "object",
              fields: [
                defineField({
                  name: "value",
                  title: "Nombre",
                  type: "number",
                  validation: (rule) =>
                    rule.required().min(0).error("Indiquez un nombre."),
                }),
                defineField({
                  name: "suffix",
                  title: "Signe après le nombre (facultatif)",
                  description: "Par exemple : +",
                  type: "string",
                }),
                localizedString({
                  name: "label",
                  title: "Légende",
                  description: "Par exemple : années d'expérience.",
                  required: true,
                }),
              ],
              preview: {
                select: { value: "value", suffix: "suffix", label: "label" },
                prepare: ({ value, suffix, label }) => ({
                  title: `${value ?? "?"}${suffix ?? ""}`,
                  subtitle: french(label),
                }),
              },
            }),
          ],
        }),
      ],
      { enabled: false },
    ),
    section("news", "4. Dernières actualités", [sectionTitle()], {
      description: "Les trois actualités les plus récentes s'affichent seules.",
    }),
    section("resources", "5. Ressources à la une", [sectionTitle()], {
      description:
        "Affiche les ressources marquées « À la une ». Masquée s'il n'y en a aucune.",
    }),
    section("testimonials", "6. Témoignages", [sectionTitle()], {
      description: "Masquée tant qu'aucun témoignage n'est publié.",
    }),
    section(
      "partners",
      "7. Organisations partenaires",
      [
        sectionTitle(),
        defineField({
          name: "items",
          title: "Logos",
          type: "array",
          of: [
            defineArrayMember({
              name: "partner",
              title: "Organisation",
              type: "object",
              fields: [
                defineField({
                  name: "name",
                  title: "Nom",
                  description: "Sert aussi de description au logo.",
                  type: "string",
                  validation: (rule) =>
                    rule.required().error("Le nom est obligatoire."),
                }),
                defineField({
                  name: "logo",
                  title: "Logo",
                  type: "image",
                  validation: (rule) =>
                    rule.required().error("Ajoutez un logo.").assetRequired(),
                }),
                defineField({
                  name: "url",
                  title: "Site web (facultatif)",
                  type: "url",
                }),
              ],
              preview: { select: { title: "name", media: "logo" } },
            }),
          ],
        }),
      ],
      {
        enabled: false,
        description: "Demandez l'accord de chaque organisation avant d'afficher son logo.",
      },
    ),
    section("contact", "8. Appel au contact", [
      sectionTitle(),
      localizedText({ name: "text", title: "Phrase" }),
    ]),
    defineField({
      name: "seo",
      title: "Référencement (Google)",
      type: "localizedSeo",
      options: { collapsible: true, collapsed: true },
    }),
  ],
  preview: { prepare: () => ({ title: "Accueil" }) },
});
