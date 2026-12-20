import type { Locale } from "next-intl";
import { getNewsListMetadata, NewsList } from "@/components/sections/news/news-list";
import { getPosts, POSTS_PER_PAGE } from "@/lib/sanity/queries";

type Props = PageProps<"/[locale]/actualites/page/[page]">;

export async function generateStaticParams({
  params,
}: {
  params: { locale: string };
}) {
  const { total } = await getPosts(params.locale as Locale, 1, null);
  const pageCount = Math.ceil(total / POSTS_PER_PAGE);
  return Array.from({ length: Math.max(pageCount - 1, 0) }, (_, index) => ({
    page: String(index + 2),
  }));
}

export async function generateMetadata({ params }: Props) {
  const { page } = await params;
  return getNewsListMetadata({ page });
}

export default async function PaginatedNewsPage({ params }: Props) {
  const { page } = await params;
  return <NewsList page={page} />;
}
