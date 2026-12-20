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
    "/actualites/[slug]": { en: "/news/[slug]" },
    "/ressources": { en: "/resources" },
    "/temoignages": { en: "/testimonials" },
    "/contact": "/contact",
    "/confidentialite": { en: "/privacy" },
    "/mentions-legales": { en: "/legal-notice" },
  },
});

export type AppPathname = keyof typeof routing.pathnames;

/** Pages sans paramètre dans l'URL */
export type StaticPathname = Exclude<AppPathname, `${string}[${string}`>;
