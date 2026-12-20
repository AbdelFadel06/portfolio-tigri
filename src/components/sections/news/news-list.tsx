import { notFound } from "next/navigation";
import { getLocale, getTranslations } from "next-intl/server";
import { AlternateLinks } from "@/components/layout/alternate-links";
import { PostCard } from "@/components/ui/post-card";
import type { Href } from "@/i18n/navigation";
import { buildMetadata } from "@/lib/metadata";
import { getCategories, getPosts, POSTS_PER_PAGE } from "@/lib/sanity/queries";
import { CategoryFilter } from "./category-filter";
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

  const { posts, total } = await getPosts(locale, page, category?._id ?? null);
  if (page > 1 && posts.length === 0) notFound();

  return {
    page,
    categories,
    category,
    posts,
    pageCount: Math.ceil(total / POSTS_PER_PAGE),
  };
}

const getAlternates = (slugs: { fr: string | null; en: string | null }) => ({
  fr: getListHref(1, slugs.fr ?? undefined),
  en: getListHref(1, slugs.en ?? undefined),
});

export async function getNewsListMetadata(params: Params) {
  const [{ page, category }, t, tNav] = await Promise.all([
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
          ? getAlternates(category.slugs)
          : { fr: "/actualites", en: "/actualites" },
  });
}

export async function NewsList(params: Params) {
  const [{ page, pageCount, posts, categories, category }, t, tNav] =
    await Promise.all([
      loadList(params),
      getTranslations("News"),
      getTranslations("Navigation"),
    ]);

  return (
    <>
      {category && <AlternateLinks alternates={getAlternates(category.slugs)} />}
      <section className="bg-linear-to-b from-tint to-white">
        <div className="site-container flex flex-col gap-5 pt-10 pb-8 md:pt-24 md:pb-12">
          {category && <p className="eyebrow">{tNav("news")}</p>}
          <h1 className="font-serif text-[42px] leading-tight font-medium md:text-6xl">
            {category?.name ?? tNav("news")}
          </h1>
          {!category && (
            <p className="text-[17px] leading-relaxed text-muted">{t("intro")}</p>
          )}
          {categories.length > 1 && (
            <div className="pt-3">
              <CategoryFilter categories={categories} activeId={category?._id ?? null} />
            </div>
          )}
        </div>
      </section>
      <section className="site-container flex flex-col gap-10 pb-12 md:gap-14 md:pb-24">
        {posts.length > 0 ? (
          <div className="grid gap-5 md:grid-cols-2 md:gap-7 lg:grid-cols-3">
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
