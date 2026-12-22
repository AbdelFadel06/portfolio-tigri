import { ExternalLink, FileText } from "lucide-react";
import { useFormatter, useTranslations } from "next-intl";
import type { SanityFile } from "@/lib/sanity/types";

type Formatter = Pick<ReturnType<typeof useFormatter>, "number" | "dateTime">;

/** Type, date, format et taille, séparés par des points. */
export function formatFileMeta(
  format: Formatter,
  {
    file,
    type,
    date,
  }: {
    file?: Pick<SanityFile, "extension" | "size"> | null;
    type?: string | null;
    /** Date au format AAAA-MM-JJ */
    date?: string | null;
  },
) {
  const inMegabytes = (file?.size ?? 0) >= 1_000_000;
  return [
    type,
    date && format.dateTime(new Date(`${date}T12:00:00Z`), { dateStyle: "long" }),
    file?.extension.toUpperCase(),
    file &&
      format.number(file.size / (inMegabytes ? 1_000_000 : 1000), {
        style: "unit",
        unit: inMegabytes ? "megabyte" : "kilobyte",
        maximumFractionDigits: inMegabytes ? 1 : 0,
      }),
  ]
    .filter(Boolean)
    .join(" · ");
}

export const consultClass =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-accent px-5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-accent-dark max-sm:w-full";

/** Lien « Consulter » : le document s'ouvre directement, dans un nouvel onglet. */
export function ConsultLink({ url, title }: { url: string; title: string }) {
  const t = useTranslations("Resources");
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t("consultLabel", { title })}
      className={consultClass}
    >
      {t("consult")}
      <ExternalLink size={16} aria-hidden="true" />
    </a>
  );
}

/** Document joint à une actualité. */
export function FileRow({ title, file }: { title: string; file: SanityFile }) {
  const format = useFormatter();

  return (
    <article className="flex flex-col gap-4 border border-line bg-white p-5 sm:flex-row sm:items-center sm:justify-between md:p-6">
      <div className="flex items-start gap-4">
        <FileText
          size={28}
          strokeWidth={1.5}
          aria-hidden="true"
          className="shrink-0 text-accent"
        />
        <div className="flex flex-col gap-1">
          <h3 className="font-semibold">{title}</h3>
          <p className="text-sm text-subtle">{formatFileMeta(format, { file })}</p>
        </div>
      </div>
      <ConsultLink url={file.url} title={title} />
    </article>
  );
}
