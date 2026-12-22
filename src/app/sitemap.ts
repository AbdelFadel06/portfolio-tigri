import type { MetadataRoute } from "next";
import type { Locale } from "next-intl";
import type { Href } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { absoluteUrl } from "@/lib/metadata";
import { getNavItems } from "@/lib/nav-items";
import {
  getAboutPage,
  getCategories,
  getResourceCategories,
  getSitemapData,
} from "@/lib/sanity/queries";

type Entry = MetadataRoute.Sitemap[number];

/**
 * Une entrée par page et par langue, avec ses équivalents dans l'autre langue
 * quand ils existent. Les pages provisoires (À propos vide, confidentialité,
 * mentions légales) sont exclues : elles sont en noindex.
 */
function entries(
  hrefs: Partial<Record<Locale, Href>>,
  lastModified?: Partial<Record<Locale, string>>,
): Entry[] {
  const languages: Record<string, string> = {};
  for (const locale of routing.locales) {
    const href = hrefs[locale];
    if (href) languages[locale] = absoluteUrl(locale, href);
  }
  const translated = Object.keys(languages).length > 1;
  if (translated && languages[routing.defaultLocale]) {
    languages["x-default"] = languages[routing.defaultLocale];
  }

  return routing.locales.flatMap((locale) =>
    languages[locale]
      ? [
          {
            url: languages[locale],
            ...(lastModified?.[locale] && {
              lastModified: new Date(lastModified[locale]),
            }),
            ...(translated && { alternates: { languages } }),
          },
        ]
      : [],
  );
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [
    navItems,
    aboutPage,
    { posts, resources, translations },
    categoriesFr,
    categoriesEn,
    typesFr,
    typesEn,
  ] = await Promise.all([
      // Le menu est le même dans les deux langues
      getNavItems(routing.defaultLocale),
      getAboutPage(routing.defaultLocale),
      getSitemapData(),
      getCategories("fr"),
      getCategories("en"),
      getResourceCategories("fr"),
      getResourceCategories("en"),
    ]);

  const pages = navItems
    .filter(({ href }) => href !== "/a-propos" || aboutPage)
    .flatMap(({ href }) => entries({ fr: href, en: href }));

  // Un article traduit est relié à sa traduction ; sinon il est seul
  const byId = new Map(posts.map((post) => [post._id, post]));
  const linked = new Set<string>();
  const articles: Entry[] = [];
  const postHref = (slug: string): Href => ({
    pathname: "/actualites/[slug]",
    params: { slug },
  });
  for (const { ids } of translations) {
    const group = (ids ?? []).flatMap((id) => byId.get(id) ?? []);
    if (group.length === 0) continue;
    group.forEach(({ _id }) => linked.add(_id));
    articles.push(
      ...entries(
        Object.fromEntries(group.map((post) => [post.language, postHref(post.slug)])),
        Object.fromEntries(group.map((post) => [post.language, post._updatedAt])),
      ),
    );
  }
  for (const post of posts) {
    if (linked.has(post._id)) continue;
    articles.push(
      ...entries(
        { [post.language]: postHref(post.slug) },
        { [post.language]: post._updatedAt },
      ),
    );
  }

  // Ressources : même principe que les articles
  const resourceById = new Map(resources.map((item) => [item._id, item]));
  const linkedResources = new Set<string>();
  const resourcePages: Entry[] = [];
  const resourceHref = (slug: string): Href => ({
    pathname: "/ressources/[slug]",
    params: { slug },
  });
  for (const { ids } of translations) {
    const group = (ids ?? []).flatMap((id) => resourceById.get(id) ?? []);
    if (group.length === 0) continue;
    group.forEach(({ _id }) => linkedResources.add(_id));
    resourcePages.push(
      ...entries(
        Object.fromEntries(group.map((item) => [item.language, resourceHref(item.slug)])),
        Object.fromEntries(group.map((item) => [item.language, item._updatedAt])),
      ),
    );
  }
  for (const item of resources) {
    if (linkedResources.has(item._id)) continue;
    resourcePages.push(
      ...entries(
        { [item.language]: resourceHref(item.slug) },
        { [item.language]: item._updatedAt },
      ),
    );
  }

  // Catégories et types : seulement les langues où la liste n'est pas vide
  const categoryHref = (slug: string): Href => ({
    pathname: "/actualites/categorie/[slug]",
    params: { slug },
  });
  const categories = [...new Set([...categoriesFr, ...categoriesEn].map(({ _id }) => _id))]
    .flatMap((id) => {
      const fr = categoriesFr.find(({ _id }) => _id === id);
      const en = categoriesEn.find(({ _id }) => _id === id);
      return entries({
        ...(fr && { fr: categoryHref(fr.slug) }),
        ...(en && { en: categoryHref(en.slug) }),
      });
    });

  const typeHref = (slug: string): Href => ({
    pathname: "/ressources/type/[type]",
    params: { type: slug },
  });
  const types = [...new Set([...typesFr, ...typesEn].map(({ _id }) => _id))].flatMap(
    (id) => {
      const fr = typesFr.find(({ _id }) => _id === id);
      const en = typesEn.find(({ _id }) => _id === id);
      return entries({
        ...(fr && { fr: typeHref(fr.slug) }),
        ...(en && { en: typeHref(en.slug) }),
      });
    },
  );

  return [...pages, ...articles, ...resourcePages, ...categories, ...types];
}
