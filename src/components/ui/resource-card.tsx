import { ArrowRight, FileText, Link2 } from "lucide-react";
import { useFormatter, useLocale, useTranslations } from "next-intl";
import { Link, type Href } from "@/i18n/navigation";
import { absoluteUrl } from "@/lib/metadata";
import type { ResourceCard as Resource } from "@/lib/sanity/types";
import { ConsultLink, consultClass, formatFileMeta } from "./file-row";
import { useShareItems } from "./share-links";
import { ShareMenu } from "./share-menu";

const shareClass =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-line-strong bg-white px-5 text-sm font-semibold transition-colors duration-200 hover:border-accent hover:text-accent max-sm:w-full";

/**
 * Une publication. « Consulter » ouvre sa page sur le site, où le document
 * s'affiche aussitôt ; une publication parue ailleurs s'ouvre sur son site
 * d'origine. « Partager » diffuse l'adresse de la page sur le site.
 */
export function ResourceCard({
  resource,
  heading: Heading = "h3",
}: {
  resource: Resource;
  heading?: "h2" | "h3";
}) {
  const t = useTranslations("Resources");
  const tShare = useTranslations("Share");
  const format = useFormatter();
  const locale = useLocale();
  const { title, summary, url, file, category, publishedAt } = resource;
  const pageHref: Href = { pathname: "/ressources/[slug]", params: { slug: resource.slug } };
  const pageUrl = absoluteUrl(locale, pageHref);
  const shareItems = useShareItems(pageUrl, title);
  const Icon = file ? FileText : Link2;

  return (
    <article className="card flex flex-col gap-5 border border-line bg-white p-6 md:p-8">
      <div className="flex items-start justify-between gap-6">
        <p className="pt-1 text-sm text-subtle">
          {formatFileMeta(format, { file, type: category?.name, date: publishedAt })}
        </p>
        <Icon size={28} strokeWidth={1.5} aria-hidden="true" className="shrink-0 text-accent" />
      </div>
      <div className="flex flex-col gap-3">
        <Heading className="display text-[22px] leading-[1.25] md:text-[24px]">{title}</Heading>
        {summary && (
          <p className="max-w-160 text-[15px] leading-[1.6] whitespace-pre-line text-muted">
            {summary}
          </p>
        )}
      </div>
      <div className="mt-auto flex flex-col gap-3 pt-1 sm:flex-row sm:items-center">
        {file ? (
          <Link href={pageHref} aria-label={t("consultPageLabel", { title })} className={consultClass}>
            {t("consult")}
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        ) : (
          <ConsultLink url={url} title={title} />
        )}
        <ShareMenu
          url={pageUrl}
          items={shareItems}
          className={shareClass}
          labels={{
            share: tShare("title"),
            shareLabel: t("shareLabel", { title }),
            copy: tShare("copy"),
            copied: tShare("copied"),
          }}
        />
      </div>
    </article>
  );
}
