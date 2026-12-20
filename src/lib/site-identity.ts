import type { Locale } from "next-intl";
import { getTranslations } from "next-intl/server";
import { getSiteSettings } from "./sanity/queries";

/** Identité venue de Sanity, avec des valeurs de secours si elle n'est pas remplie. */
export async function getSiteIdentity(locale: Locale) {
  const [settings, t] = await Promise.all([
    getSiteSettings(locale),
    getTranslations({ locale, namespace: "Site" }),
  ]);
  return {
    name: settings?.name || t("name"),
    jobTitle: settings?.jobTitle || t("jobTitle"),
    photo: settings?.photo ?? null,
    linkedinUrl: settings?.linkedinUrl ?? null,
    facebookUrl: settings?.facebookUrl ?? null,
    seo: {
      title: settings?.defaultSeo?.title || null,
      description: settings?.defaultSeo?.description || t("description"),
      image: settings?.defaultSeo?.image ?? null,
    },
  };
}
