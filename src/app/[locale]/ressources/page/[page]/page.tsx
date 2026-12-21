import type { Locale } from "next-intl";
import {
  getResourceListMetadata,
  ResourceList,
} from "@/components/sections/resources/resource-list";
import { getResources, RESOURCES_PER_PAGE } from "@/lib/sanity/queries";

type Props = PageProps<"/[locale]/ressources/page/[page]">;

export async function generateStaticParams({
  params,
}: {
  params: { locale: string };
}) {
  const resources = await getResources(params.locale as Locale);
  const pageCount = Math.ceil(resources.length / RESOURCES_PER_PAGE);
  return Array.from({ length: Math.max(pageCount - 1, 0) }, (_, index) => ({
    page: String(index + 2),
  }));
}

export async function generateMetadata({ params }: Props) {
  const { page } = await params;
  return getResourceListMetadata({ page });
}

export default async function PaginatedResourcesPage({ params }: Props) {
  const { page } = await params;
  return <ResourceList page={page} />;
}
