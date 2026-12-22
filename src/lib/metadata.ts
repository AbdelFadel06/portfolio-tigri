import type { SanityImageSource } from "@sanity/image-url";
import type { Metadata } from "next";
import type { Locale } from "next-intl";
import { getLocale } from "next-intl/server";
import { getPathname, type Href } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { shareImageUrl } from "./sanity/image";
import type { Seo } from "./sanity/types";
import { getSiteIdentity } from "./site-identity";

export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

/** Adresse complète d'une page, pour le plan du site et les données structurées */
export const absoluteUrl = (locale: Locale, href: Href) =>
  new URL(getPathname({ locale, href }), siteUrl).href;

type Options = {
  href: Href;
  /** Titre de la page ; absent sur l'accueil, qui porte le nom du site */
  title?: string;
  description?: string | null;
  image?: SanityImageSource | null;
  /** Texte saisi dans le Studio, prioritaire */
  seo?: Seo;
  /**
   * Adresse de la page dans chaque langue. Par défaut, la même page partout ;
   * null si la page n'existe que dans la langue actuelle.
   */
  alternates?: Partial<Record<Locale, Href>> | null;
  publishedTime?: string;
  /** Page provisoire : les moteurs de recherche ne doivent pas la garder */
  noindex?: boolean;
};

/** Métadonnées communes : canonical, hreflang (x-default → /fr) et Open Graph. */
export async function buildMetadata({
  href,
  title,
  description: pageDescription,
  image: pageImage,
  seo,
  alternates = { fr: href, en: href },
  publishedTime,
  noindex,
}: Options): Promise<Metadata> {
  const locale = await getLocale();
  const site = await getSiteIdentity(locale);
  const url = getPathname({ locale, href });
  const pageTitle = seo?.title || title;
  const homeTitle = site.seo.title || `${site.name} | ${site.jobTitle}`;
  const description = seo?.description || pageDescription || site.seo.description;
  const image = seo?.image ?? pageImage ?? site.seo.image ?? site.photo;
  const shared = {
    siteName: site.name,
    title: pageTitle || homeTitle,
    description,
    url,
    locale: locale === "fr" ? "fr_FR" : "en_US",
    ...(image && {
      images: [
        {
          url: shareImageUrl(image),
          width: 1200,
          height: 630,
          type: "image/jpeg",
          alt: (image as { alt?: string | null }).alt ?? pageTitle ?? site.name,
        },
      ],
    }),
  };

  const languages: Record<string, string> = {};
  for (const l of routing.locales) {
    const target = alternates?.[l];
    if (target) languages[l] = getPathname({ locale: l, href: target });
  }
  if (languages[routing.defaultLocale]) {
    languages["x-default"] = languages[routing.defaultLocale];
  }

  return {
    title: pageTitle
      ? href === "/"
        ? { absolute: pageTitle }
        : pageTitle
      : { absolute: homeTitle },
    description,
    alternates: {
      canonical: url,
      ...(alternates && { languages }),
    },
    openGraph: publishedTime
      ? { type: "article", publishedTime, ...shared }
      : { type: "website", ...shared },
    ...(image && { twitter: { card: "summary_large_image" } }),
    ...(noindex && { robots: { index: false } }),
  };
}
