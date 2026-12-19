import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";
import { getPathname } from "@/i18n/navigation";
import { routing, type AppPathname } from "@/i18n/routing";

export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

/** Métadonnées communes : canonical, hreflang (x-default → /fr) et Open Graph. */
export async function buildMetadata({
  href,
  title,
  description,
}: {
  href: AppPathname;
  title?: string;
  description?: string;
}): Promise<Metadata> {
  const locale = await getLocale();
  const t = await getTranslations("Site");
  const url = getPathname({ locale, href });
  const summary = description ?? t("description");

  return {
    title,
    description: summary,
    alternates: {
      canonical: url,
      languages: {
        ...Object.fromEntries(
          routing.locales.map((l) => [l, getPathname({ locale: l, href })]),
        ),
        "x-default": getPathname({ locale: routing.defaultLocale, href }),
      },
    },
    openGraph: {
      type: "website",
      siteName: t("name"),
      title: title ?? t("name"),
      description: summary,
      url,
      locale: locale === "fr" ? "fr_FR" : "en_US",
    },
  };
}
