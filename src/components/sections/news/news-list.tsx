import { notFound } from "next/navigation";
import { getLocale, getTranslations } from "next-intl/server";
import { AlternateLinks } from "@/components/layout/alternate-links";
import { BreadcrumbJsonLd } from "@/components/seo/json-ld";
import { FilterNav } from "@/components/ui/filter-nav";
import { PageHeader } from "@/components/ui/page-header";
import { PostCard } from "@/components/ui/post-card";
import type { Href } from "@/i18n/navigation";
import { buildMetadata } from "@/lib/metadata";
import { getCategories, getPosts, POSTS_PER_PAGE } from "@/lib/sanity/queries";
import { Pagination } from "./pagination";

type Params = {
  /** Adresse de la catégorie ; absente sur la liste complète */
  categorySlug?: string;
  /** Segment d'URL ; absent sur la première page */
  page?: string;
};

const getListHref = (page: number, slug?: string): Href => {
  if (slug) {
    return page === 1
      ? { pathname: "/actualites/categorie/[slug]", params: { slug } }
      : {
          pathname: "/actualites/categorie/[slug]/page/[page]",
          params: { slug, page: String(page) },
        };
  }
  return page === 1
    ? "/actualites"
    : { pathname: "/actualites/page/[page]", params: { page: String(page) } };
};

/** Données communes aux quatre routes de liste ; 404 si l'adresse est invalide. */
async function loadList({ categorySlug, page: pageParam }: Params) {
  const locale = await getLocale();
  // La page 1 n'a qu'une adresse : celle de la liste
  if (pageParam !== undefined && !/^([2-9]|[1-9]\d{1,3})$/.test(pageParam)) notFound();
  const page = pageParam ? Number(pageParam) : 1;

  const categories = await getCategories(locale);
  const category = categorySlug
    ? categories.find(({ slug }) => slug === categorySlug)
    : undefined;
  if (categorySlug && !category) notFound();

  const [{ posts, total }, otherCategories] = await Promise.all([
    getPosts(locale, page, category?._id ?? null),
    category ? getCategories(locale === "fr" ? "en" : "fr") : [],
  ]);
  if (page > 1 && posts.length === 0) notFound();

  // Sans actualité dans l'autre langue, la catégorie n'y a pas de page
  const translated = otherCategories.some(({ _id }) => _id === category?._id);

  return {
    page,
    categories,
    category,
    translated,
    posts,
    pageCount: Math.ceil(total / POSTS_PER_PAGE),
  };
}

const getAlternates = (slugs: { fr: string | null; en: string | null }) => ({
  fr: getListHref(1, slugs.fr ?? undefined),
  en: getListHref(1, slugs.en ?? undefined),
});

export async function getNewsListMetadata(params: Params) {
  const [{ page, category, translated }, t, tNav] = await Promise.all([
    loadList(params),
    getTranslations("News"),
    getTranslations("Navigation"),
  ]);
  const title = category ? `${category.name} | ${tNav("news")}` : tNav("news");

  return buildMetadata({
    href: getListHref(page, category?.slug),
    title: page > 1 ? t("pageTitle", { title, page }) : title,
    description: t("intro"),
    // Le nombre de pages diffère selon la langue : pas d'équivalent à déclarer
    alternates:
      page > 1
        ? null
        : category
          ? translated
            ? getAlternates(category.slugs)
            : null
          : { fr: "/actualites", en: "/actualites" },
  });
}

export async function NewsList(params: Params) {
  const [{ page, pageCount, posts, categories, category, translated }, t, tNav] =
    await Promise.all([
      loadList(params),
      getTranslations("News"),
      getTranslations("Navigation"),
    ]);

  return (
    <>
      {category && translated && (
        <AlternateLinks alternates={getAlternates(category.slugs)} />
      )}
      <BreadcrumbJsonLd
        items={[
          { name: tNav("news"), href: "/actualites" },
          ...(category ? [{ name: category.name, href: getListHref(1, category.slug) }] : []),
        ]}
      />
      <PageHeader
        title={category?.name ?? tNav("news")}
        eyebrow={category && tNav("news")}
        intro={category ? undefined : t("intro")}
      >
        {categories.length > 1 && (
          <FilterNav
            label={t("filters")}
            items={[
              { name: t("all"), href: getListHref(1), active: !category },
              ...categories.map(({ _id, name, slug }) => ({
                name,
                href: getListHref(1, slug),
                active: _id === category?._id,
              })),
            ]}
          />
        )}
      </PageHeader>
      <section className="site-container flex flex-col gap-10 pb-12 md:gap-14 md:pb-24">
        {posts.length > 0 ? (
          <div data-reveal="stagger" className="grid gap-4 md:grid-cols-2 md:gap-6 lg:grid-cols-3">
            {posts.map((post) => (
              <PostCard key={post._id} post={post} heading="h2" />
            ))}
          </div>
        ) : (
          <p className="text-[17px] text-muted">{t("empty")}</p>
        )}
        <Pagination
          page={page}
          pageCount={pageCount}
          getHref={(n) => getListHref(n, category?.slug)}
        />
      </section>
    </>
  );
}
