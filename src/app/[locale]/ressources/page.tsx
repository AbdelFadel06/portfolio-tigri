import {
  getResourceListMetadata,
  ResourceList,
} from "@/components/sections/resources/resource-list";

export const generateMetadata = () => getResourceListMetadata({});

export default function ResourcesPage() {
  return <ResourceList />;
}
