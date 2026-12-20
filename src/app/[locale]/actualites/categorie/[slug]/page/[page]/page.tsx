import { getNewsListMetadata, NewsList } from "@/components/sections/news/news-list";

type Props = PageProps<"/[locale]/actualites/categorie/[slug]/page/[page]">;

// Pages rares : générées à la première visite, puis mises en cache
export function generateStaticParams() {
  return [];
}

export async function generateMetadata({ params }: Props) {
  const { slug, page } = await params;
  return getNewsListMetadata({ categorySlug: slug, page });
}

export default async function PaginatedCategoryPage({ params }: Props) {
  const { slug, page } = await params;
  return <NewsList categorySlug={slug} page={page} />;
}
