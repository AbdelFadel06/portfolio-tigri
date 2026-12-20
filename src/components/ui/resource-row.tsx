import { FileText } from "lucide-react";
import { useFormatter, useTranslations } from "next-intl";
import type { ResourceCard } from "@/lib/sanity/types";

export function ResourceRow({ resource }: { resource: ResourceCard }) {
  const t = useTranslations("Resources");
  const format = useFormatter();
  const { url, extension, size } = resource.file;
  const inMegabytes = size >= 1_000_000;
  const fileSize = format.number(size / (inMegabytes ? 1_000_000 : 1000), {
    style: "unit",
    unit: inMegabytes ? "megabyte" : "kilobyte",
    maximumFractionDigits: inMegabytes ? 1 : 0,
  });

  return (
    <article className="card flex flex-wrap items-center gap-x-6 gap-y-4 rounded-2xl border border-line bg-white p-5 md:px-7">
      <span className="flex size-12 items-center justify-center rounded-xl bg-badge text-accent">
        <FileText size={22} strokeWidth={1.7} aria-hidden="true" />
      </span>
      <div className="min-w-0 flex-1 basis-50">
        <p className="mb-1 text-[13px] text-subtle">
          {[t(`types.${resource.resourceType}`), extension.toUpperCase(), fileSize].join(
            " · ",
          )}
        </p>
        <h3 className="text-[17px] font-semibold">{resource.title}</h3>
      </div>
      <a
        // ?dl force le téléchargement au lieu de l'ouverture dans le navigateur
        href={resource.downloadable ? `${url}?dl=` : url}
        {...(!resource.downloadable && {
          target: "_blank",
          rel: "noopener noreferrer",
        })}
        aria-label={t(resource.downloadable ? "downloadLabel" : "viewLabel", {
          title: resource.title,
        })}
        className="inline-flex min-h-11 items-center justify-center rounded-full border border-line-strong px-5 text-sm font-semibold transition-colors duration-200 hover:border-accent max-sm:w-full"
      >
        {t(resource.downloadable ? "download" : "view")}
      </a>
    </article>
  );
}
