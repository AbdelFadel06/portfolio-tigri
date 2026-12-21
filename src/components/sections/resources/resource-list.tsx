import { notFound } from "next/navigation";
import { getLocale, getTranslations } from "next-intl/server";
import { AlternateLinks } from "@/components/layout/alternate-links";
import { FileRow } from "@/components/ui/file-row";
import { FilterNav } from "@/components/ui/filter-nav";
import { BreadcrumbJsonLd } from "@/components/seo/json-ld";
import { PageHeader } from "@/components/ui/page-header";
import { Pagination } from "@/components/ui/pagination";
import type { Href } from "@/i18n/navigation";
import { buildMetadata } from "@/lib/metadata";
import { resourceTypes, resourceTypeSlugs } from "@/lib/resource-types";
import { getResources, parsePage, RESOURCES_PER_PAGE } from "@/lib/sanity/queries";
import type { ResourceType } from "@/lib/sanity/types";

type Params = {
  /** Segment d'URL du type ; absent sur la liste complète */
  typeSlug?: string;
  /** Segment d'URL ; absent sur la première page */
  page?: string;
};

const getTypeHref = (type: string): Href => ({
  pathname: "/ressources/type/[type]",
  params: { type },
});

/** Adresse d'une page de la liste, avec ou sans type */
const getListHref = (page: number, type?: string): Href => {
  if (type) {
    return page === 1
      ? getTypeHref(type)
      : {
          pathname: "/ressources/type/[type]/page/[page]",
          params: { type, page: String(page) },
        };
  }
  return page === 1
    ? "/ressources"
    : { pathname: "/ressources/page/[page]", params: { page: String(page) } };
};

const getAlternates = (type: ResourceType) => ({
  fr: getTypeHref(resourceTypeSlugs[type].fr),
  en: getTypeHref(resourceTypeSlugs[type].en),
});

/** Seuls les types ayant au moins un document dans cette langue sont proposés. */
async function loadList({ typeSlug, page: pageParam }: Params) {
  const locale = await getLocale();
  const page = parsePage(pageParam);
  if (page === null) notFound();
  const all = await getResources(locale);
  const types = resourceTypes.filter((type) =>
    all.some(({ resourceType }) => resourceType === type),
  );
  const activeType = types.find((type) => resourceTypeSlugs[type][locale] === typeSlug);
  if (typeSlug && !activeType) notFound();

  // L'autre langue peut n'avoir aucun document de ce type : sa page n'existerait pas
  const translated =
    !!activeType &&
    (await getResources(locale === "fr" ? "en" : "fr")).some(
      ({ resourceType }) => resourceType === activeType,
    );

  const filtered = activeType
    ? all.filter(({ resourceType }) => resourceType === activeType)
    : all;
  const resources = filtered.slice(
    (page - 1) * RESOURCES_PER_PAGE,
    page * RESOURCES_PER_PAGE,
  );
  if (page > 1 && resources.length === 0) notFound();

  return {
    locale,
    page,
    pageCount: Math.ceil(filtered.length / RESOURCES_PER_PAGE),
    types,
    activeType,
    translated,
    resources,
  };
}

export async function getResourceListMetadata(params: Params) {
  const [{ locale, page, activeType, translated }, t, tNav, tPages] = await Promise.all([
    loadList(params),
    getTranslations("Resources"),
    getTranslations("Navigation"),
    getTranslations("Pagination"),
  ]);
  const title = activeType
    ? `${t(`types.${activeType}`)} | ${tNav("resources")}`
    : tNav("resources");
  const typeSlug = activeType ? resourceTypeSlugs[activeType][locale] : undefined;

  return buildMetadata({
    href: getListHref(page, typeSlug),
    title: page > 1 ? tPages("pageTitle", { title, page }) : title,
    description: t("intro"),
    // Le nombre de pages diffère selon la langue : pas d'équivalent à déclarer
    alternates:
      page > 1
        ? null
        : activeType
          ? translated
            ? getAlternates(activeType)
            : null
          : { fr: "/ressources", en: "/ressources" },
  });
}

export async function ResourceList(params: Params) {
  const [{ locale, page, pageCount, types, activeType, translated, resources }, t, tNav] =
    await Promise.all([
    loadList(params),
    getTranslations("Resources"),
    getTranslations("Navigation"),
  ]);

  return (
    <>
      {activeType && translated && (
        <AlternateLinks alternates={getAlternates(activeType)} />
      )}
      <BreadcrumbJsonLd
        items={[
          { name: tNav("resources"), href: "/ressources" },
          ...(activeType
            ? [
                {
                  name: t(`types.${activeType}`),
                  href: getTypeHref(resourceTypeSlugs[activeType][locale]),
                },
              ]
            : []),
        ]}
      />
      <PageHeader
        title={activeType ? t(`types.${activeType}`) : tNav("resources")}
        eyebrow={activeType && tNav("resources")}
        intro={activeType ? undefined : t("intro")}
      >
        {types.length > 1 && (
          <FilterNav
            label={t("filters")}
            prefix={t("filterBy")}
            items={[
              { name: t("all"), href: "/ressources", active: !activeType },
              ...types.map((type) => ({
                name: t(`types.${type}`),
                href: getAlternates(type)[locale],
                active: type === activeType,
              })),
            ]}
          />
        )}
      </PageHeader>
      <section className="site-container flex flex-col gap-10 pb-12 md:gap-14 md:pb-24">
        {resources.length > 0 ? (
          <div data-reveal="stagger" className="grid gap-4 md:gap-6 lg:grid-cols-2">
            {resources.map((resource) => (
              <FileRow
                key={resource._id}
                heading="h2"
                href={{ pathname: "/ressources/[slug]", params: { slug: resource.slug } }}
                title={resource.title}
                type={t(`types.${resource.resourceType}`)}
                date={resource.publishedAt}
                summary={resource.summary}
                file={resource.file}
                downloadable={resource.downloadable}
              />
            ))}
          </div>
        ) : (
          <p className="text-[17px] text-muted">{t("empty")}</p>
        )}
        <Pagination
          page={page}
          pageCount={pageCount}
          getHref={(n) =>
            getListHref(n, activeType ? resourceTypeSlugs[activeType][locale] : undefined)
          }
        />
      </section>
    </>
  );
}
