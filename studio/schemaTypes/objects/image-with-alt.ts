import { defineField, defineType } from "sanity";
import { localizedString } from "../fields";

/** Image d'un document rédigé dans une seule langue */
export const imageWithAlt = defineType({
  name: "imageWithAlt",
  title: "Image",
  type: "image",
  options: { hotspot: true },
  fields: [
    defineField({
      name: "alt",
      title: "Description de l'image",
      description:
        "Décrivez ce qu'on voit, en une phrase courte. Elle est lue aux personnes malvoyantes et aide Google.",
      type: "string",
      validation: (rule) =>
        rule.custom((alt, context) => {
          const image = context.parent as { asset?: unknown } | undefined;
          return !image?.asset || alt?.trim()
            ? true
            : "La description de l'image est obligatoire.";
        }),
    }),
    defineField({ name: "caption", title: "Légende (facultatif)", type: "string" }),
  ],
});

/** Image commune aux deux langues : seule sa description est traduite */
export const localizedImage = defineType({
  name: "localizedImage",
  title: "Image",
  type: "image",
  options: { hotspot: true },
  validation: (rule) =>
    rule.custom((image) => {
      const value = image as
        | { asset?: unknown; alt?: { language?: string; value?: string }[] }
        | undefined;
      if (!value?.asset) return true;
      return value.alt?.some((a) => a.language === "fr" && a.value?.trim())
        ? true
        : "La description de l'image en français est obligatoire.";
    }),
  fields: [
    localizedString({
      name: "alt",
      title: "Description de l'image",
      description:
        "Décrivez ce qu'on voit, en une phrase courte. Elle est lue aux personnes malvoyantes et aide Google.",
    }),
  ],
});
