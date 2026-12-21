import { ArrowLeft, ArrowRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link, type Href } from "@/i18n/navigation";

type Props = {
  page: number;
  pageCount: number;
  /** Adresse d'une page ; la première est la liste elle-même */
  getHref: (page: number) => Href;
};

// Rond avec la flèche seule sur mobile, pilule avec le texte à partir de 640 px
const stepClass =
  "inline-flex size-11 shrink-0 items-center justify-center gap-2 rounded-full border text-[13px] font-semibold tracking-[.06em] uppercase transition-colors duration-200 sm:w-auto sm:px-5";
const numberClass =
  "flex size-11 items-center justify-center rounded-full text-sm font-semibold transition-colors duration-200";

/** Première, dernière et voisines de la page actuelle ; null marque une coupure. */
function getVisiblePages(page: number, pageCount: number) {
  const pages: (number | null)[] = [];
  for (let n = 1; n <= pageCount; n++) {
    if (n === 1 || n === pageCount || Math.abs(n - page) <= 1) pages.push(n);
    else if (pages.at(-1) !== null) pages.push(null);
  }
  return pages;
}

/**
 * Précédent / suivant de part et d'autre ; au centre, « Page 2 sur 5 » sur
 * mobile et les numéros de page à partir de la tablette. Rien s'il n'y a
 * qu'une page.
 */
export function Pagination({ page, pageCount, getHref }: Props) {
  const t = useTranslations("Pagination");
  if (pageCount < 2) return null;

  const step = (target: number, direction: "previous" | "next") => {
    const Icon = direction === "previous" ? ArrowLeft : ArrowRight;
    const content = (
      <>
        {direction === "next" && <span className="hidden sm:inline">{t(direction)}</span>}
        <Icon size={16} aria-hidden="true" />
        {direction === "previous" && (
          <span className="hidden sm:inline">{t(direction)}</span>
        )}
      </>
    );
    const exists = target >= 1 && target <= pageCount;
    // Sans page avant ou après, le bouton reste à sa place mais inactif
    return exists ? (
      <Link
        href={getHref(target)}
        aria-label={t(`${direction}Label`)}
        rel={direction === "previous" ? "prev" : "next"}
        className={`${stepClass} border-line-strong hover:border-accent hover:text-accent`}
      >
        {content}
      </Link>
    ) : (
      <span aria-hidden="true" className={`${stepClass} border-line text-subtle opacity-50`}>
        {content}
      </span>
    );
  };

  return (
    <nav
      aria-label={t("label")}
      className="flex items-center justify-between gap-3 border-t border-line pt-8"
    >
      {step(page - 1, "previous")}
      <p className="text-sm font-semibold whitespace-nowrap text-muted md:hidden">
        {t("status", { page, count: pageCount })}
      </p>
      <ul className="hidden items-center gap-1.5 md:flex">
        {getVisiblePages(page, pageCount).map((n, index) => (
          <li key={n ?? `gap-${index}`}>
            {n === null ? (
              <span aria-hidden="true" className="px-1 text-subtle">
                …
              </span>
            ) : (
              <Link
                href={getHref(n)}
                aria-label={t("page", { page: n })}
                aria-current={n === page ? "page" : undefined}
                className={
                  n === page
                    ? `${numberClass} bg-accent text-white`
                    : `${numberClass} text-ink hover:bg-badge hover:text-accent`
                }
              >
                {n}
              </Link>
            )}
          </li>
        ))}
      </ul>
      {step(page + 1, "next")}
    </nav>
  );
}
