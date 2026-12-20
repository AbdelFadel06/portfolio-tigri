import type { AppPathname } from "@/i18n/routing";

// TODO(étape 6) : remplacer par une requête Sanity. Le lien Témoignages reste
// masqué tant qu'aucun témoignage n'est publié.
const hasTestimonials = false;

const allItems = [
  { href: "/", key: "home" },
  { href: "/a-propos", key: "about" },
  { href: "/actualites", key: "news" },
  { href: "/ressources", key: "resources" },
  { href: "/temoignages", key: "testimonials" },
  { href: "/contact", key: "contact" },
] as const satisfies readonly { href: AppPathname; key: string }[];

export const navItems = allItems.filter(
  (item) => item.key !== "testimonials" || hasTestimonials,
);

export type NavLink = { href: AppPathname; label: string };
