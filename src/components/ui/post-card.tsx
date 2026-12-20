import { useFormatter } from "next-intl";
import { Link } from "@/i18n/navigation";
import type { PostCard as Post } from "@/lib/sanity/types";
import { SanityImage } from "./sanity-image";

type Props = {
  post: Post;
  /** Niveau du titre, selon la place de la carte dans la page */
  heading?: "h2" | "h3";
};

export function PostCard({ post, heading: Heading = "h3" }: Props) {
  const format = useFormatter();

  return (
    <article className="card group relative flex flex-col overflow-hidden rounded-[18px] border border-line bg-white md:rounded-[20px]">
      <div className="aspect-16/10 overflow-hidden bg-badge">
        {post.coverImage && (
          <SanityImage
            image={post.coverImage}
            alt={post.coverImage.alt ?? ""}
            width={800}
            height={500}
            sizes="(min-width: 1200px) 360px, (min-width: 768px) 33vw, 100vw"
            className="card-image size-full object-cover"
          />
        )}
      </div>
      <div className="flex flex-col gap-3 p-4.5 md:p-6">
        <div className="flex flex-wrap items-center gap-2.5 text-[13px]">
          {post.category && (
            <span className="rounded-full bg-badge px-2.5 py-1 font-semibold text-accent">
              {post.category}
            </span>
          )}
          <time dateTime={post.publishedAt} className="text-subtle">
            {format.dateTime(new Date(`${post.publishedAt}T12:00:00Z`), {
              dateStyle: "long",
            })}
          </time>
        </div>
        <Heading className="text-[17px] leading-[1.4] font-semibold md:text-[19px]">
          {/* Le lien couvre toute la carte, mais seul le titre est lu */}
          <Link
            href={{ pathname: "/actualites/[slug]", params: { slug: post.slug } }}
            className="after:absolute after:inset-0"
          >
            {post.title}
          </Link>
        </Heading>
        {post.excerpt && (
          <p className="line-clamp-3 text-[15px] leading-[1.6] text-muted">
            {post.excerpt}
          </p>
        )}
      </div>
    </article>
  );
}
