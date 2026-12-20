import { useTranslations } from "next-intl";
import { PostCard } from "@/components/ui/post-card";
import { SectionHeading } from "@/components/ui/section-heading";
import { TextLink } from "@/components/ui/text-link";
import type { PostCard as Post } from "@/lib/sanity/types";

export function LatestNews({ title, posts }: { title: string; posts: Post[] }) {
  const t = useTranslations("Home");

  return (
    <section className="site-container flex flex-col gap-6 py-10 md:gap-10 md:py-24">
      <SectionHeading
        eyebrow={t("news.eyebrow")}
        title={title}
        action={<TextLink href="/actualites">{t("news.all")} →</TextLink>}
      />
      <div className="grid gap-5 md:grid-cols-3 md:gap-7">
        {posts.map((post) => (
          <PostCard key={post._id} post={post} />
        ))}
      </div>
    </section>
  );
}
