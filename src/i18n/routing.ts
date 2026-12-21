import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["fr", "en"],
  defaultLocale: "fr",
  localePrefix: "always",
  // hreflang est déclaré page par page dans generateMetadata (x-default → /fr)
  alternateLinks: false,
  pathnames: {
    "/": "/",
    "/a-propos": { en: "/about" },
    "/actualites": { en: "/news" },
    "/actualites/page/[page]": { en: "/news/page/[page]" },
    "/actualites/categorie/[slug]": { en: "/news/category/[slug]" },
    "/actualites/categorie/[slug]/page/[page]": {
      en: "/news/category/[slug]/page/[page]",
    },
    "/actualites/[slug]": { en: "/news/[slug]" },
    "/ressources": { en: "/resources" },
    "/ressources/page/[page]": { en: "/resources/page/[page]" },
    "/ressources/type/[type]": { en: "/resources/type/[type]" },
    "/ressources/type/[type]/page/[page]": {
      en: "/resources/type/[type]/page/[page]",
    },
    "/ressources/[slug]": { en: "/resources/[slug]" },
    "/temoignages": { en: "/testimonials" },
    "/temoignages/page/[page]": { en: "/testimonials/page/[page]" },
    "/contact": "/contact",
    "/confidentialite": { en: "/privacy" },
    "/mentions-legales": { en: "/legal-notice" },
  },
});

export type AppPathname = keyof typeof routing.pathnames;

/** Pages sans paramètre dans l'URL */
export type StaticPathname = Exclude<AppPathname, `${string}[${string}`>;
