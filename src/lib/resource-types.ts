import type { Locale } from "next-intl";
import type { ResourceType } from "./sanity/types";

/**
 * Types de documents dans l'ordre d'affichage, avec leur adresse par langue.
 * Les clés sont celles du Studio (studio/schemaTypes/documents/resource.ts).
 */
export const resourceTypeSlugs: Record<ResourceType, Record<Locale, string>> = {
  report: { fr: "rapport", en: "report" },
  article: { fr: "article", en: "article" },
  guide: { fr: "guide", en: "guide" },
  presentation: { fr: "presentation", en: "presentation" },
  other: { fr: "autre", en: "other" },
};

export const resourceTypes = Object.keys(resourceTypeSlugs) as ResourceType[];
