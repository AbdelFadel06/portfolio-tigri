import { useFormatter } from "next-intl";
import { Link } from "@/i18n/navigation";
import type { PostCard as Post } from "@/lib/sanity/types";
import { SanityImage } from "./sanity-image";

type Props = {
  post: Post;
  /** Niveau du titre, selon la place de la carte dans la page */
  heading?: "h2" | "h3";
};

/** Carte photo : catégorie et date en haut, titre en bas, sur un dégradé sombre. */
export function PostCard({ post, heading: Heading = "h3" }: Props) {
  const format = useFormatter();

  return (
    <article className="card relative isolate flex min-h-72 flex-col justify-between gap-10 overflow-hidden bg-accent-dark p-5 text-white md:min-h-80 md:p-6">
      {post.coverImage && (
        <SanityImage
          image={post.coverImage}
          alt={post.coverImage.alt ?? ""}
          width={800}
          height={600}
          sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
          className="card-image absolute inset-0 -z-10 size-full object-cover"
        />
      )}
      {/* Deux voiles : le texte reste lisible même sur une image claire */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-linear-to-b from-ink/75 to-transparent to-35%"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-linear-to-t from-ink/95 via-ink/75 via-45% to-transparent to-80%"
      />
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 text-xs font-semibold tracking-[.1em] uppercase">
        {post.category && <span>{post.category}</span>}
        <time dateTime={post.publishedAt} className="text-on-dark-strong">
          {format.dateTime(new Date(`${post.publishedAt}T12:00:00Z`), {
            dateStyle: "long",
          })}
        </time>
      </div>
      <Heading className="display text-[26px] leading-[1.02] md:text-[28px]">
        {/* Le lien couvre toute la carte, mais seul le titre est lu */}
        <Link
          href={{ pathname: "/actualites/[slug]", params: { slug: post.slug } }}
          className="after:absolute after:inset-0"
        >
          {post.title}
        </Link>
      </Heading>
    </article>
  );
}
