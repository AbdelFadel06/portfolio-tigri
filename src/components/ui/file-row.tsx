import { FileText } from "lucide-react";
import { useFormatter, useTranslations } from "next-intl";
import { Link, type Href } from "@/i18n/navigation";
import type { SanityFile } from "@/lib/sanity/types";

type Props = {
  title: string;
  file: SanityFile;
  /** Type de document, avant le format et la taille */
  type?: string;
  downloadable?: boolean;
  /** Date au format AAAA-MM-JJ */
  date?: string | null;
  summary?: string | null;
  heading?: "h2" | "h3";
  /** Page de la ressource : le bouton y mène au lieu d'ouvrir le fichier */
  href?: Href;
};

const actionClass =
  "mt-auto inline-flex min-h-11 items-center justify-center gap-2 self-start rounded-full border border-line-strong px-5 text-sm font-semibold transition-colors duration-200 hover:border-accent hover:text-accent max-sm:w-full";

type Formatter = Pick<ReturnType<typeof useFormatter>, "number" | "dateTime">;

/** Type, date, format et taille, séparés par des points. */
export function formatFileMeta(
  format: Formatter,
  { file, type, date }: Pick<Props, "file" | "type" | "date">,
) {
  const inMegabytes = file.size >= 1_000_000;
  const fileSize = format.number(file.size / (inMegabytes ? 1_000_000 : 1000), {
    style: "unit",
    unit: inMegabytes ? "megabyte" : "kilobyte",
    maximumFractionDigits: inMegabytes ? 1 : 0,
  });
  return [
    type,
    date && format.dateTime(new Date(`${date}T12:00:00Z`), { dateStyle: "long" }),
    file.extension.toUpperCase(),
    fileSize,
  ]
    .filter(Boolean)
    .join(" · ");
}

export function FileRow({
  title,
  file,
  type,
  downloadable = true,
  date,
  summary,
  heading: Heading = "h3",
  href,
}: Props) {
  const t = useTranslations("Resources");
  const format = useFormatter();

  return (
    <article className="card flex flex-col gap-5 border border-line bg-white p-6 md:p-8">
      <div className="flex items-start justify-between gap-6">
        <p className="pt-1 text-sm text-subtle">{formatFileMeta(format, { file, type, date })}</p>
        <FileText
          size={30}
          strokeWidth={1.5}
          aria-hidden="true"
          className="shrink-0 text-accent"
        />
      </div>
      <div className="flex flex-col gap-3">
        <Heading className="display text-[22px] leading-[1.25] md:text-[24px]">
          {href ? (
            <Link href={href} className="transition-colors duration-200 hover:text-accent">
              {title}
            </Link>
          ) : (
            title
          )}
        </Heading>
        {summary && (
          <p className="max-w-160 text-[15px] leading-[1.6] whitespace-pre-line text-muted">
            {summary}
          </p>
        )}
      </div>
      {href ? (
        <Link
          href={href}
          aria-label={t("consultLabel", { title })}
          className={actionClass}
        >
          {t("consult")}
        </Link>
      ) : (
        <a
          // ?dl force le téléchargement au lieu de l'ouverture dans le navigateur
          href={downloadable ? `${file.url}?dl=` : file.url}
          {...(!downloadable && { target: "_blank", rel: "noopener noreferrer" })}
          aria-label={t(downloadable ? "downloadLabel" : "viewLabel", { title })}
          className={actionClass}
        >
          {t(downloadable ? "download" : "view")}
        </a>
      )}
    </article>
  );
}
