import { getLocale, getTranslations } from "next-intl/server";
import type { Href } from "@/i18n/navigation";
import { absoluteUrl } from "@/lib/metadata";

/**
 * Données structurées pour les moteurs de recherche. Les « < » sont échappés :
 * un texte saisi dans le Studio ne peut pas fermer la balise script.
 */
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({ "@context": "https://schema.org", ...data }).replace(
          /</g,
          "\\u003c",
        ),
      }}
    />
  );
}

/** Fil d'Ariane des pages internes ; l'accueil est ajouté en premier. */
export async function BreadcrumbJsonLd({
  items,
}: {
  items: { name: string; href: Href }[];
}) {
  const [locale, t] = await Promise.all([getLocale(), getTranslations("Navigation")]);
  const all = [{ name: t("home"), href: "/" as Href }, ...items];

  return (
    <JsonLd
      data={{
        "@type": "BreadcrumbList",
        itemListElement: all.map(({ name, href }, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name,
          item: absoluteUrl(locale, href),
        })),
      }}
    />
  );
}
