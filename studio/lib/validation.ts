import type { CustomValidator } from "sanity";

type LocalizedItem = { _key: string; language?: string; value?: unknown };

function hasValue(items: LocalizedItem[] | undefined, language: string) {
  const value = items?.find((item) => item.language === language)?.value;
  if (typeof value === "string") return value.trim().length > 0;
  if (Array.isArray(value)) return value.length > 0;
  return value != null;
}

/** Français obligatoire : bloque la publication. */
export const frenchRequired: CustomValidator<LocalizedItem[] | undefined> = (
  items,
) => hasValue(items, "fr") || "Le texte en français est obligatoire.";

/** Anglais conseillé : simple avertissement. */
export const englishAdvised: CustomValidator<LocalizedItem[] | undefined> = (
  items,
) =>
  !hasValue(items, "fr") ||
  hasValue(items, "en") ||
  "Pensez à ajouter la traduction en anglais.";
