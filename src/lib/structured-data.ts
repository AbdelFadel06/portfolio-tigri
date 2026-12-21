import type { Locale } from "next-intl";
import { absoluteUrl, siteUrl } from "./metadata";
import { urlFor } from "./sanity/image";
import type { Post } from "./sanity/types";
import type { getSiteIdentity } from "./site-identity";

type Site = Awaited<ReturnType<typeof getSiteIdentity>>;

/** Identifiant commun : l'auteur des articles est la personne de l'accueil */
const personId = `${new URL("/", siteUrl).href}#person`;

export function personData(site: Site, locale: Locale) {
  const sameAs = [site.linkedinUrl, site.facebookUrl].filter(Boolean);
  return {
    "@type": "Person",
    "@id": personId,
    name: site.name,
    jobTitle: site.jobTitle,
    description: site.seo.description,
    url: absoluteUrl(locale, "/"),
    ...(site.photo && { image: urlFor(site.photo).width(800).url() }),
    ...(sameAs.length > 0 && { sameAs }),
  };
}

export function articleData(post: Post, url: string, site: Site, locale: Locale) {
  const image = post.seo?.image ?? post.coverImage;
  return {
    "@type": "Article",
    headline: post.title,
    ...(post.excerpt && { description: post.excerpt }),
    datePublished: post.publishedAt,
    dateModified: post._updatedAt,
    inLanguage: locale,
    mainEntityOfPage: url,
    ...(image && { image: [urlFor(image).width(1200).url()] }),
    author: { "@type": "Person", "@id": personId, name: site.name, url: absoluteUrl(locale, "/") },
  };
}
