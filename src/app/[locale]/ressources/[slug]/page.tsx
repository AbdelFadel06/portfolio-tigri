import { ArrowLeft, FileText, Link2 } from "lucide-react";
import { notFound } from "next/navigation";
import type { Locale } from "next-intl";
import { getFormatter, getLocale, getTranslations } from "next-intl/server";
import { AlternateLinks } from "@/components/layout/alternate-links";
import { BreadcrumbJsonLd } from "@/components/seo/json-ld";
import { ConsultLink, formatFileMeta } from "@/components/ui/file-row";
import { PdfViewer } from "@/components/ui/pdf-viewer";
import { ShareLinks } from "@/components/ui/share-links";
import { TextLink } from "@/components/ui/text-link";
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

  const { title, summary, file, url } = resource;
  const Icon = file ? FileText : Link2;
  const pageUrl = absoluteUrl(locale, getResourceHref(slug));

  return (
    <>
      <AlternateLinks alternates={getAlternates(resource, locale)} />
      <BreadcrumbJsonLd
        items={[
          { name: tNav("resources"), href: "/ressources" },
          { name: title, href: getResourceHref(slug) },
        ]}
      />
      <article className="mx-auto flex max-w-216 flex-col gap-7 px-5 pt-6 pb-12 md:gap-8 md:px-8 md:pt-12 md:pb-20">
        <TextLink href="/ressources">
          <ArrowLeft size={16} aria-hidden="true" className="mr-2" />
          {t("backToList")}
        </TextLink>
        <header className="flex flex-col gap-5">
          <p className="flex items-center gap-2.5 text-sm text-subtle">
            <Icon
              size={20}
              strokeWidth={1.6}
              aria-hidden="true"
              className="shrink-0 text-accent"
            />
            {formatFileMeta(format, {
              file,
              type: resource.category?.name,
              date: resource.publishedAt,
            })}
          </p>
          <h1 className="display text-[30px] leading-[1.15] text-balance md:text-[44px]">
            {title}
          </h1>
          {summary && (
            <p className="leading-relaxed whitespace-pre-line text-muted md:text-lg">
              {summary}
            </p>
          )}
        </header>
        <ShareLinks url={pageUrl} title={title} compact />
        {/* Le document s'affiche ici ; une publication parue ailleurs s'ouvre sur son site */}
        {file?.extension === "pdf" ? (
          <PdfViewer
            url={url}
            labels={{
              label: t("viewer.label", { title }),
              loading: t("viewer.loading"),
              error: t("viewer.error"),
              open: t("viewer.open"),
              pages: t.raw("viewer.pages") as string,
            }}
          />
        ) : (
          <div className="flex border-t border-line pt-8">
            <ConsultLink url={url} title={title} />
          </div>
        )}
      </article>
    </>
  );
}
