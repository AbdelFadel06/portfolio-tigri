import type { Locale } from "next-intl";
import {
  getResourceListMetadata,
  ResourceList,
} from "@/components/sections/resources/resource-list";
import { resourceTypes, resourceTypeSlugs } from "@/lib/resource-types";
import { getResources } from "@/lib/sanity/queries";

type Props = PageProps<"/[locale]/ressources/type/[type]">;

export async function generateStaticParams({
  params,
}: {
  params: { locale: string };
}) {
  const locale = params.locale as Locale;
  const resources = await getResources(locale);
  return resourceTypes
    .filter((type) => resources.some(({ resourceType }) => resourceType === type))
    .map((type) => ({ type: resourceTypeSlugs[type][locale] }));
}

export async function generateMetadata({ params }: Props) {
  const { type } = await params;
  return getResourceListMetadata({ typeSlug: type });
}

export default async function ResourceTypePage({ params }: Props) {
  const { type } = await params;
  return <ResourceList typeSlug={type} />;
}
