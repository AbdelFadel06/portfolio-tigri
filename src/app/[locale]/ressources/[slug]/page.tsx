import { ArrowLeft, Download, ExternalLink, FileText } from "lucide-react";
import { notFound } from "next/navigation";
import type { Locale } from "next-intl";
import { getFormatter, getLocale, getTranslations } from "next-intl/server";
import { AlternateLinks } from "@/components/layout/alternate-links";
import { BreadcrumbJsonLd } from "@/components/seo/json-ld";
import { buttonClass } from "@/components/ui/button-styles";
import { formatFileMeta } from "@/components/ui/file-row";
import { ShareLinks } from "@/components/ui/share-links";
import { TextLink } from "@/components/ui/text-link";
import { TitleText } from "@/components/ui/title-text";
import type { Href } from "@/i18n/navigation";
import { absoluteUrl, buildMetadata } from "@/lib/metadata";
import { getResource, getResourceSlugs } from "@/lib/sanity/queries";
import type { Resource } from "@/lib/sanity/types";

type Props = PageProps<"/[locale]/ressources/[slug]">;

const getResourceHref = (slug: string): Href => ({
  pathname: "/ressources/[slug]",
  params: { slug },
});

/** Adresses de la ressource dans chaque langue ; seulement la sienne si elle n'est pas traduite. */
function getAlternates(resource: Resource, locale: Locale) {
  const other = locale === "fr" ? "en" : "fr";
  return {
    [locale]: getResourceHref(resource.slug),
    ...(resource.translationSlug && {
      [other]: getResourceHref(resource.translationSlug),
    }),
  } as Partial<Record<Locale, Href>>;
}

export async function generateStaticParams({
  params,
}: {
  params: { locale: string };
}) {
  const slugs = await getResourceSlugs(params.locale as Locale);
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const [{ slug }, locale] = await Promise.all([params, getLocale()]);
  const resource = await getResource(locale, slug);
  if (!resource) notFound();

  return buildMetadata({
    href: getResourceHref(slug),
    title: resource.title,
    description: resource.summary,
    alternates: resource.translationSlug ? getAlternates(resource, locale) : null,
  });
}

/** Une publication : sa présentation, l'accès au document et le partage. */
export default async function ResourcePage({ params }: Props) {
  const [{ slug }, locale, t, tNav, format] = await Promise.all([
    params,
    getLocale(),
    getTranslations("Resources"),
    getTranslations("Navigation"),
    getFormatter(),
  ]);
  const resource = await getResource(locale, slug);
  if (!resource) notFound();

  const { title, summary, file, downloadable } = resource;
  const url = absoluteUrl(locale, getResourceHref(slug));

  return (
    <>
      <AlternateLinks alternates={getAlternates(resource, locale)} />
      <BreadcrumbJsonLd
        items={[
          { name: tNav("resources"), href: "/ressources" },
          { name: title, href: getResourceHref(slug) },
        ]}
      />
      <article className="mx-auto flex max-w-196 flex-col gap-8 px-5 pt-6 pb-12 md:gap-10 md:px-8 md:pt-14 md:pb-20">
        <TextLink href="/ressources">
          <ArrowLeft size={16} aria-hidden="true" className="mr-2" />
          {t("backToList")}
        </TextLink>
        <header className="flex flex-col gap-5">
          <p className="flex items-center gap-2.5 text-sm text-subtle">
            <FileText
              size={20}
              strokeWidth={1.6}
              aria-hidden="true"
              className="shrink-0 text-accent"
            />
            {formatFileMeta(format, {
              file,
              type: t(`types.${resource.resourceType}`),
              date: resource.publishedAt,
            })}
          </p>
          <h1 className="display text-[36px] leading-[1.12] text-balance md:text-[56px]">
            <TitleText>{title}</TitleText>
          </h1>
          {summary && (
            <p className="text-lg leading-relaxed whitespace-pre-line text-muted">
              {summary}
            </p>
          )}
        </header>
        <div className="flex flex-col gap-3 border-t border-line pt-8 sm:flex-row sm:flex-wrap">
          <a
            href={file.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t("openLabel")}
            className={buttonClass("accent")}
          >
            {t("open")}
            <span
              aria-hidden="true"
              className="flex size-9 shrink-0 items-center justify-center rounded-full bg-white text-accent"
            >
              <ExternalLink size={17} />
            </span>
          </a>
          {downloadable && (
            <a
              // ?dl force le téléchargement au lieu de l'ouverture dans le navigateur
              href={`${file.url}?dl=`}
              className={buttonClass("outline")}
            >
              {t("download")}
              <span
                aria-hidden="true"
                className="flex size-9 shrink-0 items-center justify-center rounded-full bg-accent text-white"
              >
                <Download size={17} />
              </span>
            </a>
          )}
        </div>
        <ShareLinks url={url} title={title} />
      </article>
    </>
  );
}
