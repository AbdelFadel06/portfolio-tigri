import type { Locale } from "next-intl";
import {
  getResourceListMetadata,
  ResourceList,
} from "@/components/sections/resources/resource-list";
import { getResourceCategories } from "@/lib/sanity/queries";

type Props = PageProps<"/[locale]/ressources/type/[type]">;

export async function generateStaticParams({
  params,
}: {
  params: { locale: string };
}) {
  const types = await getResourceCategories(params.locale as Locale);
  return types.map(({ slug }) => ({ type: slug }));
}

export async function generateMetadata({ params }: Props) {
  const { type } = await params;
  return getResourceListMetadata({ typeSlug: type });
}

export default async function ResourceTypePage({ params }: Props) {
  const { type } = await params;
  return <ResourceList typeSlug={type} />;
}
