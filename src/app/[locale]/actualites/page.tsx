import { getNewsListMetadata, NewsList } from "@/components/sections/news/news-list";

export const generateMetadata = () => getNewsListMetadata({});

export default function NewsPage() {
  return <NewsList />;
}
