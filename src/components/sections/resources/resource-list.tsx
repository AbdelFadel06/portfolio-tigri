import { notFound } from "next/navigation";
import { getLocale, getTranslations } from "next-intl/server";
import { AlternateLinks } from "@/components/layout/alternate-links";
import { FileRow } from "@/components/ui/file-row";
import { FilterNav } from "@/components/ui/filter-nav";
import { BreadcrumbJsonLd } from "@/components/seo/json-ld";
import { PageHeader } from "@/components/ui/page-header";
import type { Href } from "@/i18n/navigation";
import { buildMetadata } from "@/lib/metadata";
import { resourceTypes, resourceTypeSlugs } from "@/lib/resource-types";
import { getResources } from "@/lib/sanity/queries";
import type { ResourceType } from "@/lib/sanity/types";

type Params = {
  /** Segment d'URL du type ; absent sur la liste complète */
  typeSlug?: string;
};

const getTypeHref = (type: string): Href => ({
  pathname: "/ressources/type/[type]",
  params: { type },
});

const getAlternates = (type: ResourceType) => ({
  fr: getTypeHref(resourceTypeSlugs[type].fr),
  en: getTypeHref(resourceTypeSlugs[type].en),
});

/** Seuls les types ayant au moins un document dans cette langue sont proposés. */
async function loadList({ typeSlug }: Params) {
  const locale = await getLocale();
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

  return {
    locale,
    types,
    activeType,
    translated,
    resources: activeType
      ? all.filter(({ resourceType }) => resourceType === activeType)
      : all,
  };
}

export async function getResourceListMetadata(params: Params) {
  const [{ locale, activeType, translated }, t, tNav] = await Promise.all([
    loadList(params),
    getTranslations("Resources"),
    getTranslations("Navigation"),
  ]);
  if (!activeType) {
    return buildMetadata({
      href: "/ressources",
      title: tNav("resources"),
      description: t("intro"),
    });
  }
  const alternates = getAlternates(activeType);
  return buildMetadata({
    href: alternates[locale],
    title: `${t(`types.${activeType}`)} | ${tNav("resources")}`,
    description: t("intro"),
    alternates: translated ? alternates : null,
  });
}

export async function ResourceList(params: Params) {
  const [{ locale, types, activeType, translated, resources }, t, tNav] = await Promise.all([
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
      <section className="site-container pb-12 md:pb-24">
        {resources.length > 0 ? (
          <div data-reveal="stagger" className="grid gap-4 md:gap-6 lg:grid-cols-2">
            {resources.map((resource) => (
              <FileRow
                key={resource._id}
                id={resource.slug}
                heading="h2"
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
      </section>
    </>
  );
}
