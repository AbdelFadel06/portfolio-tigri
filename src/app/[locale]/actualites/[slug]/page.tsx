import { ArrowLeft } from "lucide-react";
import { notFound } from "next/navigation";
import type { Locale } from "next-intl";
import { getFormatter, getLocale, getTranslations } from "next-intl/server";
import { AlternateLinks } from "@/components/layout/alternate-links";
import { BreadcrumbJsonLd, JsonLd } from "@/components/seo/json-ld";
import { ShareLinks } from "@/components/sections/news/share-links";
import { FileRow } from "@/components/ui/file-row";
import { PostCard } from "@/components/ui/post-card";
import { RichText } from "@/components/ui/rich-text";
import { SanityImage } from "@/components/ui/sanity-image";
import { TextLink } from "@/components/ui/text-link";
import { Link, type Href } from "@/i18n/navigation";
import { absoluteUrl, buildMetadata } from "@/lib/metadata";
import { getImageSize } from "@/lib/sanity/image";
import { getPost, getPostSlugs } from "@/lib/sanity/queries";
import type { Post } from "@/lib/sanity/types";
import { getSiteIdentity } from "@/lib/site-identity";
import { articleData } from "@/lib/structured-data";

type Props = PageProps<"/[locale]/actualites/[slug]">;

const getPostHref = (slug: string): Href => ({
  pathname: "/actualites/[slug]",
  params: { slug },
});

/** Adresses de l'article dans chaque langue ; seulement la sienne s'il n'est pas traduit. */
function getAlternates(post: Post, locale: Locale) {
  const other = locale === "fr" ? "en" : "fr";
  return {
    [locale]: getPostHref(post.slug),
    ...(post.translationSlug && { [other]: getPostHref(post.translationSlug) }),
  } as Partial<Record<Locale, Href>>;
}

export async function generateStaticParams({
  params,
}: {
  params: { locale: string };
}) {
  const slugs = await getPostSlugs(params.locale as Locale);
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const [{ slug }, locale] = await Promise.all([params, getLocale()]);
  const post = await getPost(locale, slug);
  if (!post) notFound();

  return buildMetadata({
    href: getPostHref(slug),
    title: post.title,
    description: post.excerpt,
    image: post.coverImage,
    seo: post.seo,
    alternates: post.translationSlug ? getAlternates(post, locale) : null,
    publishedTime: post.publishedAt,
  });
}

const sectionTitle = "font-serif text-2xl font-medium md:text-3xl";

export default async function PostPage({ params }: Props) {
  const [{ slug }, locale, t, tNav, format] = await Promise.all([
    params,
    getLocale(),
    getTranslations("News"),
    getTranslations("Navigation"),
    getFormatter(),
  ]);
  const [post, site] = await Promise.all([
    getPost(locale, slug),
    getSiteIdentity(locale),
  ]);
  if (!post) notFound();

  const { title, category, coverImage, gallery, related } = post;
  const attachments = post.attachments?.flatMap(({ file, ...rest }) =>
    file ? [{ ...rest, file }] : [],
  );
  const url = absoluteUrl(locale, getPostHref(slug));

  return (
    <>
      <AlternateLinks alternates={getAlternates(post, locale)} />
      <JsonLd data={articleData(post, url, site, locale)} />
      <BreadcrumbJsonLd
        items={[
          { name: tNav("news"), href: "/actualites" },
          ...(category
            ? [
                {
                  name: category.name,
                  href: {
                    pathname: "/actualites/categorie/[slug]",
                    params: { slug: category.slug },
                  } as Href,
                },
              ]
            : []),
          { name: title, href: getPostHref(slug) },
        ]}
      />
      <article>
        <header className="bg-linear-to-b from-tint to-white">
          <div className="mx-auto flex max-w-196 flex-col gap-5 px-5 pt-6 pb-8 md:px-8 md:pt-14 md:pb-10">
            <TextLink href="/actualites">
              <ArrowLeft size={16} aria-hidden="true" className="mr-2" />
              {t("backToList")}
            </TextLink>
            <div className="flex flex-wrap items-center gap-3 text-sm">
              {category && (
                <Link
                  href={{
                    pathname: "/actualites/categorie/[slug]",
                    params: { slug: category.slug },
                  }}
                  className="relative rounded-full bg-badge px-3 py-1.5 font-semibold text-accent after:absolute after:inset-x-0 after:-inset-y-2 hover:text-accent-dark"
                >
                  {category.name}
                </Link>
              )}
              <time dateTime={post.publishedAt} className="text-subtle">
                {format.dateTime(new Date(`${post.publishedAt}T12:00:00Z`), {
                  dateStyle: "long",
                })}
              </time>
            </div>
            <h1 className="font-serif text-[34px] leading-[1.15] font-medium text-balance md:text-5xl">
              {title}
            </h1>
            {post.excerpt && (
              <p className="text-lg leading-relaxed text-muted md:text-xl">
                {post.excerpt}
              </p>
            )}
          </div>
        </header>
        <div className="mx-auto flex max-w-196 flex-col gap-10 px-5 pb-12 md:gap-12 md:px-8 md:pb-20">
          {coverImage && (
            <SanityImage
              image={coverImage}
              alt={coverImage.alt ?? ""}
              width={1600}
              height={1000}
              sizes="(min-width: 784px) 720px, 100vw"
              preload
              className="h-auto w-full rounded-3xl"
            />
          )}
          {post.body && <RichText value={post.body} />}
          {!!gallery?.length && (
            <section className="flex flex-col gap-5">
              <h2 className={sectionTitle}>{t("gallery")}</h2>
              <ul className="gap-4 sm:columns-2">
                {gallery.map((image) => (
                  <li key={image._key} className="mb-4 break-inside-avoid">
                    <figure className="flex flex-col gap-2">
                      <SanityImage
                        image={image}
                        alt={image.alt ?? ""}
                        {...getImageSize(image)}
                        sizes="(min-width: 784px) 352px, (min-width: 640px) 50vw, 100vw"
                        className="h-auto w-full rounded-2xl"
                      />
                      {image.caption && (
                        <figcaption className="text-sm text-subtle">
                          {image.caption}
                        </figcaption>
                      )}
                    </figure>
                  </li>
                ))}
              </ul>
            </section>
          )}
          {!!attachments?.length && (
            <section className="flex flex-col gap-5">
              <h2 className={sectionTitle}>{t("attachments")}</h2>
              <div className="flex flex-col gap-3.5">
                {attachments.map(({ _key, title: name, file }) => (
                  <FileRow key={_key} title={name} file={file} />
                ))}
              </div>
            </section>
          )}
          <ShareLinks url={url} title={title} />
        </div>
      </article>
      {related.length > 0 && (
        <section className="bg-tint-soft">
          <div className="site-container flex flex-col gap-6 py-10 md:gap-10 md:py-22">
            <h2 className="font-serif text-3xl font-medium md:text-[42px]">
              {t("related")}
            </h2>
            <div className="grid gap-5 md:grid-cols-3 md:gap-7">
              {related.map((item) => (
                <PostCard key={item._id} post={item} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
