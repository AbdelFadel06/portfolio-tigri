import type { Locale } from "next-intl";
import type { StaticPathname } from "@/i18n/routing";
import { getSiteSettings, hasTestimonials } from "./sanity/queries";

const allItems = [
  { href: "/", key: "home" },
  { href: "/a-propos", key: "about" },
  { href: "/actualites", key: "news" },
  { href: "/ressources", key: "resources" },
  { href: "/temoignages", key: "testimonials" },
  { href: "/contact", key: "contact" },
] as const satisfies readonly { href: StaticPathname; key: string }[];

/** Accueil et Contact sont toujours visibles ; Témoignages exige un témoignage publié. */
export async function getNavItems(locale: Locale) {
  const [settings, withTestimonials] = await Promise.all([
    getSiteSettings(locale),
    hasTestimonials(),
  ]);
  return allItems.filter(({ key }) => {
    if (key === "home" || key === "contact") return true;
    if (key === "testimonials" && !withTestimonials) return false;
    return settings?.menu?.[key] !== false;
  });
}

export type NavLink = { href: StaticPathname; label: string };
