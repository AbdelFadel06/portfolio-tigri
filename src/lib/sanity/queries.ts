import type { Locale } from "next-intl";
import { cache } from "react";
import { sanityFetch } from "./client";
import type {
  AboutPage,
  Category,
  HomeData,
  LocalizedSlugs,
  Post,
  PostCard,
  Resource,
  ResourceCard,
  SiteSettings,
  Testimonial,
} from "./types";

/** Champ traduit : langue demandée, sinon français. */
const t = (field: string) =>
  `"${field}": coalesce(${field}[language == $locale][0].value, ${field}[language == "fr"][0].value)`;

const seo = `seo{ ${t("title")}, ${t("description")}, image }`;

const settingsQuery = `*[_id == "siteSettings"][0]{
  name,
  ${t("jobTitle")},
  photo{ ..., ${t("alt")} },
  linkedinUrl,
  facebookUrl,
  menu,
  "defaultSeo": defaultSeo{ ${t("title")}, ${t("description")}, image }
}`;

export const getSiteSettings = cache((locale: Locale) =>
  sanityFetch<SiteSettings | null>(settingsQuery, { locale }, ["siteSettings"]),
);

export const hasTestimonials = cache(() =>
  sanityFetch<boolean>(`count(*[_type == "testimonial"]) > 0`, {}, [
    "testimonial",
  ]),
);

const postCard = `{
  _id,
  title,
  "slug": slug.current,
  publishedAt,
  excerpt,
  "category": category->{ ${t("name")} }.name,
  coverImage
}`;

// Sans adresse anglaise, la catégorie garde son adresse française
const category = `{
  _id,
  ${t("name")},
  "slug": select(
    $locale == "en" => coalesce(slug.en.current, slug.fr.current),
    slug.fr.current
  )
}`;

// Un fichier, ou à défaut un lien vers une publication parue ailleurs
const resourceFields = `
  _id,
  title,
  "slug": slug.current,
  summary,
  publishedAt,
  "category": category->${category},
  "url": coalesce(file.asset->url, link),
  "file": file.asset->{ extension, size }`;

const resourceCard = `{${resourceFields}
}`;

const resourceFilter = `_type == "resource" && language == $locale
  && defined(slug.current) && (defined(file.asset) || defined(link))`;

// La citation traduite si elle existe, sinon l'original avec sa langue
const testimonialCard = `{
  _id,
  name,
  role,
  organization,
  photo,
  "quote": select(
    originalLanguage == $locale => quote,
    coalesce(translatedQuote, quote)
  ),
  "quoteLanguage": select(
    originalLanguage == $locale || defined(translatedQuote) => $locale,
    originalLanguage
  )
}`;

const homeQuery = `{
  "page": *[_id == "homePage"][0]{
    hero{ enabled, ${t("welcome")}, ${t("intro")}, ${t("typedTitles")} },
    expertise{
      enabled,
      ${t("title")},
      items[]{ _key, icon, ${t("title")}, ${t("description")} }
    },
    stats{ enabled, items[]{ _key, value, suffix, ${t("label")} } },
    news{ enabled, ${t("title")} },
    resources{ enabled, ${t("title")} },
    testimonials{ enabled, ${t("title")} },
    partners{ enabled, ${t("title")}, items[]{ _key, name, url, logo } },
    contact{ enabled, ${t("title")}, ${t("text")} },
    ${seo}
  },
  "posts": *[_type == "post" && language == $locale && defined(slug.current)]
    | order(publishedAt desc, _createdAt desc)[0...3]${postCard},
  "resources": *[
    ${resourceFilter} && featured == true
  ] | order(publishedAt desc)[0...3]${resourceCard},
  "testimonials": *[_type == "testimonial"]
    | order(_createdAt desc)[0...6]${testimonialCard}
}`;

export const getHomeData = cache((locale: Locale) =>
  sanityFetch<HomeData>(homeQuery, { locale }, [
    "homePage",
    "post",
    "category",
    "resource",
    "testimonial",
  ]),
);

const aboutQuery = `*[_id == "aboutPage"][0]{
  ${t("presentation")},
  skills[]{ _key, ${t("name")} },
  // Les domaines d'intervention sont ceux de l'accueil : une seule liste à tenir à jour
  "expertise": *[_id == "homePage"][0].expertise.items[]{
    _key, icon, ${t("title")}, ${t("description")}
  },
  ${seo}
}`;

export const getAboutPage = cache((locale: Locale) =>
  sanityFetch<AboutPage>(aboutQuery, { locale }, ["aboutPage", "homePage"]),
);

/** Catégories ayant au moins une actualité dans cette langue */
export const getCategories = cache((locale: Locale) =>
  sanityFetch<(Category & { slugs: LocalizedSlugs; count: number })[]>(
    `*[_type == "category" && defined(slug.fr.current)]{
      ...${category},
      "slugs": {
        "fr": slug.fr.current,
        "en": coalesce(slug.en.current, slug.fr.current)
      },
      "count": count(*[
        _type == "post" && language == $locale && category._ref == ^._id
      ])
    }[count > 0] | order(name asc)`,
    { locale },
    ["category", "post"],
  ),
);

/** Types de publications ayant au moins une ressource dans cette langue */
export const getResourceCategories = cache((locale: Locale) =>
  sanityFetch<(Category & { slugs: LocalizedSlugs })[]>(
    `*[_type == "resourceCategory" && defined(slug.fr.current)]{
      ...${category},
      "slugs": {
        "fr": slug.fr.current,
        "en": coalesce(slug.en.current, slug.fr.current)
      },
      "count": count(*[${resourceFilter} && category._ref == ^._id])
    }[count > 0] | order(name asc)`,
    { locale },
    ["resourceCategory", "resource"],
  ),
);

export const getResources = cache((locale: Locale) =>
  sanityFetch<ResourceCard[]>(
    `*[${resourceFilter}]
      | order(publishedAt desc, _createdAt desc)${resourceCard}`,
    { locale },
    ["resource", "resourceCategory"],
  ),
);

export const getResourceSlugs = (locale: Locale) =>
  sanityFetch<string[]>(
    `*[${resourceFilter}].slug.current`,
    { locale },
    ["resource"],
  );

export const getResource = cache((locale: Locale, slug: string) =>
  sanityFetch<Resource | null>(
    `*[${resourceFilter} && slug.current == $slug][0]{${resourceFields},
      _updatedAt,
      "translationSlug": *[
        _type == "translation.metadata" && references(^._id)
      ][0].translations[language != $locale][0].value->slug.current
    }`,
    { locale, slug },
    ["resource", "resourceCategory", "translation.metadata"],
  ),
);

export const getTestimonials = cache((locale: Locale) =>
  sanityFetch<Testimonial[]>(
    `*[_type == "testimonial"] | order(_createdAt desc)${testimonialCard}`,
    { locale },
    ["testimonial"],
  ),
);

export const POSTS_PER_PAGE = 9;
export const RESOURCES_PER_PAGE = 8;
export const TESTIMONIALS_PER_PAGE = 6;

/** Numéro de page lu dans l'URL : la page 1 n'a pas d'adresse /page/1 */
export const parsePage = (value?: string) => {
  if (value === undefined) return 1;
  return /^([2-9]|[1-9]\d{1,3})$/.test(value) ? Number(value) : null;
};

const postFilter = `_type == "post" && language == $locale && defined(slug.current)
  && ($categoryId == null || category._ref == $categoryId)`;

export const getPosts = cache(
  (locale: Locale, page: number, categoryId: string | null) =>
    sanityFetch<{ posts: PostCard[]; total: number }>(
      `{
        "posts": *[${postFilter}]
          | order(publishedAt desc, _createdAt desc)[$start...$end]${postCard},
        "total": count(*[${postFilter}])
      }`,
      {
        locale,
        categoryId,
        start: (page - 1) * POSTS_PER_PAGE,
        end: page * POSTS_PER_PAGE,
      },
      ["post", "category"],
    ),
);

export const getPostSlugs = (locale: Locale) =>
  sanityFetch<string[]>(
    `*[_type == "post" && language == $locale && defined(slug.current)].slug.current`,
    { locale },
    ["post"],
  );

/** Tout ce que le plan du site doit lister, en une requête */
export const getSitemapData = () =>
  sanityFetch<{
    posts: { _id: string; language: Locale; slug: string; _updatedAt: string }[];
    resources: { _id: string; language: Locale; slug: string; _updatedAt: string }[];
    translations: { ids: string[] }[];
  }>(
    `{
      "posts": *[_type == "post" && defined(slug.current) && language in ["fr", "en"]]{
        _id, language, "slug": slug.current, _updatedAt
      },
      "resources": *[_type == "resource" && defined(slug.current) && (defined(file.asset) || defined(link)) && language in ["fr", "en"]]{
        _id, language, "slug": slug.current, _updatedAt
      },
      "translations": *[_type == "translation.metadata"]{ "ids": translations[].value._ref }
    }`,
    {},
    ["post", "resource", "translation.metadata"],
  );

export const getPost = cache((locale: Locale, slug: string) =>
  sanityFetch<Post | null>(
    `*[_type == "post" && language == $locale && slug.current == $slug][0]{
      _id,
      _updatedAt,
      title,
      "slug": slug.current,
      publishedAt,
      excerpt,
      category->${category},
      coverImage,
      body,
      gallery[defined(asset)],
      attachments[]{ _key, title, "file": file.asset->{ url, extension, size } },
      seo,
      "translationSlug": *[
        _type == "translation.metadata" && references(^._id)
      ][0].translations[language != $locale][0].value->slug.current,
      "related": *[
        _type == "post" && language == $locale && defined(slug.current)
        && category._ref == ^.category._ref && _id != ^._id
      ] | order(publishedAt desc)[0...3]${postCard}
    }`,
    { locale, slug },
    ["post", "category", "translation.metadata"],
  ),
);
