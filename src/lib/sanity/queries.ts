import type { Locale } from "next-intl";
import { cache } from "react";
import { sanityFetch } from "./client";
import type { AboutPage, HomeData, SiteSettings } from "./types";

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

const resourceCard = `{
  _id,
  title,
  resourceType,
  "downloadable": downloadable != false,
  "file": file.asset->{ url, extension, size }
}`;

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
    hero{ enabled, ${t("welcome")}, ${t("intro")} },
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
  "posts": *[_type == "post" && language == $locale]
    | order(publishedAt desc, _createdAt desc)[0...3]${postCard},
  "resources": *[
    _type == "resource" && language == $locale && featured == true && defined(file.asset)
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
  "cvUrl": select(
    $locale == "en" => coalesce(cv.en.asset->url, cv.fr.asset->url),
    cv.fr.asset->url
  ),
  timeline[]{ _key, ${t("period")}, ${t("title")}, organization, ${t("description")} },
  education[]{ _key, year, ${t("title")}, school },
  skills[]{ _key, ${t("name")} },
  ${seo}
}`;

export const getAboutPage = cache((locale: Locale) =>
  sanityFetch<AboutPage>(aboutQuery, { locale }, ["aboutPage"]),
);
