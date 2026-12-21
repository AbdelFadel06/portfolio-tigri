import { ArrowLeft, ArrowRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link, type Href } from "@/i18n/navigation";

type Props = {
  page: number;
  pageCount: number;
  /** Adresse d'une page ; la première est la liste elle-même */
  getHref: (page: number) => Href;
};

const itemClass =
  "flex size-11 items-center justify-center rounded-full border text-sm font-semibold transition-colors duration-200";
const linkClass = `${itemClass} border-line-strong hover:border-accent`;

/** Première, dernière et voisines de la page actuelle ; null marque une coupure. */
function getVisiblePages(page: number, pageCount: number) {
  const pages: (number | null)[] = [];
  for (let n = 1; n <= pageCount; n++) {
    if (n === 1 || n === pageCount || Math.abs(n - page) <= 1) pages.push(n);
    else if (pages.at(-1) !== null) pages.push(null);
  }
  return pages;
}

export function Pagination({ page, pageCount, getHref }: Props) {
  const t = useTranslations("News");
  if (pageCount < 2) return null;

  return (
    <nav aria-label={t("pagination")}>
      <ul className="flex flex-wrap items-center justify-center gap-2">
        {page > 1 && (
          <li>
            <Link href={getHref(page - 1)} aria-label={t("previous")} className={linkClass}>
              <ArrowLeft size={18} aria-hidden="true" />
            </Link>
          </li>
        )}
        {getVisiblePages(page, pageCount).map((n, index) => (
          <li key={n ?? `gap-${index}`}>
            {n === null ? (
              <span aria-hidden="true">…</span>
            ) : (
              <Link
                href={getHref(n)}
                aria-label={t("page", { page: n })}
                aria-current={n === page ? "page" : undefined}
                className={
                  n === page ? `${itemClass} border-accent bg-accent text-white` : linkClass
                }
              >
                {n}
              </Link>
            )}
          </li>
        ))}
        {page < pageCount && (
          <li>
            <Link href={getHref(page + 1)} aria-label={t("next")} className={linkClass}>
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </li>
        )}
      </ul>
    </nav>
  );
}
