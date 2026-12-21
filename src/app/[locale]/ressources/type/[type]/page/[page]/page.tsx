import type { Locale } from "next-intl";
import {
  getResourceListMetadata,
  ResourceList,
} from "@/components/sections/resources/resource-list";
import { resourceTypes, resourceTypeSlugs } from "@/lib/resource-types";
import { getResources, RESOURCES_PER_PAGE } from "@/lib/sanity/queries";

type Props = PageProps<"/[locale]/ressources/type/[type]/page/[page]">;

export async function generateStaticParams({
  params,
}: {
  params: { locale: string };
}) {
  const locale = params.locale as Locale;
  const resources = await getResources(locale);
  return resourceTypes.flatMap((type) => {
    const count = resources.filter(({ resourceType }) => resourceType === type).length;
    const pageCount = Math.ceil(count / RESOURCES_PER_PAGE);
    return Array.from({ length: Math.max(pageCount - 1, 0) }, (_, index) => ({
      type: resourceTypeSlugs[type][locale],
      page: String(index + 2),
    }));
  });
}

export async function generateMetadata({ params }: Props) {
  const { type, page } = await params;
  return getResourceListMetadata({ typeSlug: type, page });
}

export default async function PaginatedResourceTypePage({ params }: Props) {
  const { type, page } = await params;
  return <ResourceList typeSlug={type} page={page} />;
}
