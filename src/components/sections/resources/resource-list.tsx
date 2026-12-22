import { notFound } from "next/navigation";
import { getLocale, getTranslations } from "next-intl/server";
import { AlternateLinks } from "@/components/layout/alternate-links";
import { BreadcrumbJsonLd } from "@/components/seo/json-ld";
import { FilterNav } from "@/components/ui/filter-nav";
import { PageHeader } from "@/components/ui/page-header";
import { Pagination } from "@/components/ui/pagination";
import { ResourceCard } from "@/components/ui/resource-card";
import type { Href } from "@/i18n/navigation";
import { buildMetadata } from "@/lib/metadata";
import {
  getResourceCategories,
  getResources,
  parsePage,
  RESOURCES_PER_PAGE,
} from "@/lib/sanity/queries";
import type { LocalizedSlugs } from "@/lib/sanity/types";

type Params = {
  /** Adresse du type de publication ; absente sur la liste complète */
  typeSlug?: string;
  /** Segment d'URL ; absent sur la première page */
  page?: string;
};

/** Adresse d'une page de la liste, avec ou sans type */
export const getResourceListHref = (page: number, type?: string): Href => {
  if (type) {
    return page === 1
      ? { pathname: "/ressources/type/[type]", params: { type } }
      : {
          pathname: "/ressources/type/[type]/page/[page]",
          params: { type, page: String(page) },
        };
  }
  return page === 1
    ? "/ressources"
    : { pathname: "/ressources/page/[page]", params: { page: String(page) } };
};

const getAlternates = (slugs: LocalizedSlugs) => ({
  fr: getResourceListHref(1, slugs.fr ?? undefined),
  en: getResourceListHref(1, slugs.en ?? undefined),
});

/** Seuls les types ayant au moins une ressource dans cette langue sont proposés. */
async function loadList({ typeSlug, page: pageParam }: Params) {
  const locale = await getLocale();
  const page = parsePage(pageParam);
  if (page === null) notFound();

  const [all, types] = await Promise.all([
    getResources(locale),
    getResourceCategories(locale),
  ]);
  const type = typeSlug ? types.find(({ slug }) => slug === typeSlug) : undefined;
  if (typeSlug && !type) notFound();

  // Sans ressource de ce type dans l'autre langue, sa page n'y existe pas
  const translated =
    !!type &&
    (await getResourceCategories(locale === "fr" ? "en" : "fr")).some(
      ({ _id }) => _id === type._id,
    );

  const filtered = type ? all.filter(({ category }) => category?._id === type._id) : all;
  const resources = filtered.slice(
    (page - 1) * RESOURCES_PER_PAGE,
    page * RESOURCES_PER_PAGE,
  );
  if (page > 1 && resources.length === 0) notFound();

  return {
    page,
    pageCount: Math.ceil(filtered.length / RESOURCES_PER_PAGE),
    types,
    type,
    translated,
    resources,
  };
}

export async function getResourceListMetadata(params: Params) {
  const [{ page, type, translated }, t, tNav, tPages] = await Promise.all([
    loadList(params),
    getTranslations("Resources"),
    getTranslations("Navigation"),
    getTranslations("Pagination"),
  ]);
  const title = type ? `${type.name} | ${tNav("resources")}` : tNav("resources");

  return buildMetadata({
    href: getResourceListHref(page, type?.slug),
    title: page > 1 ? tPages("pageTitle", { title, page }) : title,
    description: t("intro"),
    // Le nombre de pages diffère selon la langue : pas d'équivalent à déclarer
    alternates:
      page > 1
        ? null
        : type
          ? translated
            ? getAlternates(type.slugs)
            : null
          : { fr: "/ressources", en: "/ressources" },
  });
}

export async function ResourceList(params: Params) {
  const [{ page, pageCount, types, type, translated, resources }, t, tNav] =
    await Promise.all([
      loadList(params),
      getTranslations("Resources"),
      getTranslations("Navigation"),
    ]);

  return (
    <>
      {type && translated && <AlternateLinks alternates={getAlternates(type.slugs)} />}
      <BreadcrumbJsonLd
        items={[
          { name: tNav("resources"), href: "/ressources" },
          ...(type ? [{ name: type.name, href: getResourceListHref(1, type.slug) }] : []),
        ]}
      />
      <PageHeader
        title={type ? type.name : tNav("resources")}
        eyebrow={type && tNav("resources")}
        intro={type ? undefined : t("intro")}
      >
        {types.length > 1 && (
          <FilterNav
            label={t("filters")}
            prefix={t("filterBy")}
            items={[
              { name: t("all"), href: "/ressources", active: !type },
              ...types.map(({ _id, name, slug }) => ({
                name,
                href: getResourceListHref(1, slug),
                active: _id === type?._id,
              })),
            ]}
          />
        )}
      </PageHeader>
      <section className="site-container flex flex-col gap-10 pb-12 md:gap-14 md:pb-24">
        {resources.length > 0 ? (
          <div data-reveal="stagger" className="grid gap-4 md:gap-6 lg:grid-cols-2">
            {resources.map((resource) => (
              <ResourceCard key={resource._id} resource={resource} heading="h2" />
            ))}
          </div>
        ) : (
          <p className="text-[17px] text-muted">{t("empty")}</p>
        )}
        <Pagination
          page={page}
          pageCount={pageCount}
          getHref={(n) => getResourceListHref(n, type?.slug)}
        />
      </section>
    </>
  );
}
