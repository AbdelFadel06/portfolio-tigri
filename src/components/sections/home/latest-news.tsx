import { useTranslations } from "next-intl";
import { ButtonLink } from "@/components/ui/button-link";
import { PostCard } from "@/components/ui/post-card";
import { SectionHeading } from "@/components/ui/section-heading";
import type { PostCard as Post } from "@/lib/sanity/types";

export function LatestNews({ title, posts }: { title: string; posts: Post[] }) {
  const t = useTranslations("Home");

  return (
    <section className="site-container flex flex-col gap-8 py-10 md:gap-12 md:py-24">
      <SectionHeading
        eyebrow={t("news.eyebrow")}
        title={title}
        action={
          <ButtonLink href="/actualites" variant="outline">
            {t("news.all")}
          </ButtonLink>
        }
      />
      <div data-reveal="stagger" className="grid gap-4 md:grid-cols-2 md:gap-6 lg:grid-cols-3">
        {posts.map((post) => (
          <PostCard key={post._id} post={post} />
        ))}
      </div>
    </section>
  );
}
