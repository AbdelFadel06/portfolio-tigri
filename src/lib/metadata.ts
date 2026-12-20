import type { Metadata } from "next";
import { getLocale } from "next-intl/server";
import { getPathname } from "@/i18n/navigation";
import { routing, type StaticPathname } from "@/i18n/routing";
import { urlFor } from "./sanity/image";
import type { Seo } from "./sanity/types";
import { getSiteIdentity } from "./site-identity";

export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

/** Métadonnées communes : canonical, hreflang (x-default → /fr) et Open Graph. */
export async function buildMetadata({
  href,
  title,
  seo,
}: {
  href: StaticPathname;
  /** Titre de la page ; absent sur l'accueil, qui porte le nom du site */
  title?: string;
  /** Texte saisi dans le Studio, prioritaire */
  seo?: Seo;
}): Promise<Metadata> {
  const locale = await getLocale();
  const site = await getSiteIdentity(locale);
  const url = getPathname({ locale, href });
  const pageTitle = seo?.title || title;
  const homeTitle = site.seo.title || `${site.name} | ${site.jobTitle}`;
  const description = seo?.description || site.seo.description;
  const image = seo?.image ?? site.seo.image ?? site.photo;

  return {
    title: pageTitle
      ? href === "/"
        ? { absolute: pageTitle }
        : pageTitle
      : { absolute: homeTitle },
    description,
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
      siteName: site.name,
      title: pageTitle || homeTitle,
      description,
      url,
      locale: locale === "fr" ? "fr_FR" : "en_US",
      ...(image && {
        images: [
          {
            url: urlFor(image).width(1200).height(630).fit("crop").url(),
            width: 1200,
            height: 630,
          },
        ],
      }),
    },
  };
}
