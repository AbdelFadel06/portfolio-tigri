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
      className="card flex scroll-mt-24 flex-wrap items-center gap-x-6 gap-y-4 rounded-2xl border border-line bg-white p-5 target:border-accent md:px-7"
    >
      <span className="flex size-12 items-center justify-center rounded-xl bg-badge text-accent">
        <FileText size={22} strokeWidth={1.7} aria-hidden="true" />
      </span>
      <div className="min-w-0 flex-1 basis-50">
        <p className="mb-1 text-[13px] text-subtle">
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
        <Heading className="text-[17px] font-semibold">{title}</Heading>
        {summary && (
          <p className="mt-1.5 max-w-160 text-[15px] leading-[1.6] whitespace-pre-line text-muted">
            {summary}
          </p>
        )}
      </div>
      <a
        // ?dl force le téléchargement au lieu de l'ouverture dans le navigateur
        href={downloadable ? `${file.url}?dl=` : file.url}
        {...(!downloadable && { target: "_blank", rel: "noopener noreferrer" })}
        aria-label={t(downloadable ? "downloadLabel" : "viewLabel", { title })}
        className="inline-flex min-h-11 items-center justify-center rounded-full border border-line-strong px-5 text-sm font-semibold transition-colors duration-200 hover:border-accent max-sm:w-full"
      >
        {t(downloadable ? "download" : "view")}
      </a>
    </article>
  );
}
