import type { Locale } from "next-intl";
import { getNewsListMetadata, NewsList } from "@/components/sections/news/news-list";
import { getCategories } from "@/lib/sanity/queries";

type Props = PageProps<"/[locale]/actualites/categorie/[slug]">;

export async function generateStaticParams({
  params,
}: {
  params: { locale: string };
}) {
  const categories = await getCategories(params.locale as Locale);
  return categories.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  return getNewsListMetadata({ categorySlug: slug });
}

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params;
  return <NewsList categorySlug={slug} />;
}
