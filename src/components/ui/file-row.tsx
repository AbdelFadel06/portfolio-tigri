import { FileText } from "lucide-react";
import { useFormatter, useTranslations } from "next-intl";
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
  /** Ancre, pour partager un lien direct vers le document */
  id?: string;
};

export function FileRow({
  title,
  file,
  type,
  downloadable = true,
  date,
  summary,
  heading: Heading = "h3",
  id,
}: Props) {
  const t = useTranslations("Resources");
  const format = useFormatter();
  const inMegabytes = file.size >= 1_000_000;
  const fileSize = format.number(file.size / (inMegabytes ? 1_000_000 : 1000), {
    style: "unit",
    unit: inMegabytes ? "megabyte" : "kilobyte",
    maximumFractionDigits: inMegabytes ? 1 : 0,
  });

  return (
    <article
      id={id}
      className="card flex scroll-mt-28 flex-col gap-5 border border-line bg-white p-6 target:border-accent md:p-8"
    >
      <div className="flex items-start justify-between gap-6">
        <p className="pt-1 text-xs font-semibold tracking-[.08em] text-subtle uppercase">
          {[
            type,
            date &&
              format.dateTime(new Date(`${date}T12:00:00Z`), { dateStyle: "long" }),
            file.extension.toUpperCase(),
            fileSize,
          ]
            .filter(Boolean)
            .join(" · ")}
        </p>
        <FileText
          size={30}
          strokeWidth={1.5}
          aria-hidden="true"
          className="shrink-0 text-accent"
        />
      </div>
      <div className="flex flex-col gap-3">
        <Heading className="display text-[26px] leading-[1.02] md:text-[30px]">{title}</Heading>
        {summary && (
          <p className="max-w-160 text-[15px] leading-[1.6] whitespace-pre-line text-muted">
            {summary}
          </p>
        )}
      </div>
      <a
        // ?dl force le téléchargement au lieu de l'ouverture dans le navigateur
        href={downloadable ? `${file.url}?dl=` : file.url}
        {...(!downloadable && { target: "_blank", rel: "noopener noreferrer" })}
        aria-label={t(downloadable ? "downloadLabel" : "viewLabel", { title })}
        className="mt-auto inline-flex min-h-11 items-center justify-center gap-2 self-start rounded-full border border-line-strong px-5 text-[13px] font-semibold tracking-[.06em] uppercase transition-colors duration-200 hover:border-accent hover:text-accent max-sm:w-full"
      >
        {t(downloadable ? "download" : "view")}
      </a>
    </article>
  );
}
