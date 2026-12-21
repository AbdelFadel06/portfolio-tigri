"use client";

import { useLocale, type Locale } from "next-intl";
import { Flag } from "@/components/ui/flag";
import { Link, usePathname, type Href } from "@/i18n/navigation";
import { routing, type StaticPathname } from "@/i18n/routing";
import { useAlternates } from "./alternate-links";

/**
 * Page à ouvrir dans une langue : l'adresse fournie par la page (article,
 * catégorie), sinon la même page, sinon la rubrique (/actualites/… → /actualites).
 */
function useSwitchTarget() {
  const pathname = usePathname();
  const alternates = useAlternates();
  return (locale: Locale): Href =>
    alternates?.[locale] ??
    ((pathname.includes("[")
      ? `/${pathname.split("/")[1]}`
      : pathname) as StaticPathname);
}

type Props = {
  /** Nom accessible du groupe de liens */
  label: string;
  /** Nom accessible de chaque langue */
  localeLabels: Record<Locale, string>;
  tone?: "light" | "dark";
};

/** Les deux langues côte à côte, la langue active en surbrillance. */
export function LanguageSwitcher({ label, localeLabels, tone = "light" }: Props) {
  const current = useLocale();
  const getTarget = useSwitchTarget();
  const dark = tone === "dark";

  return (
    <div
      role="group"
      aria-label={label}
      className={`inline-flex gap-0.5 rounded-full border p-1 ${dark ? "border-line-dark" : "border-line-strong"}`}
    >
      {routing.locales.map((locale) => {
        const active = locale === current;
        const colors = active
          ? dark
            ? "bg-white text-ink"
            : "bg-accent text-white"
          : dark
            ? "text-on-dark-strong"
            : "text-ink";
        return (
          <Link
            key={locale}
            href={getTarget(locale)}
            locale={locale}
            hrefLang={locale}
            aria-label={localeLabels[locale]}
            aria-current={active ? "true" : undefined}
            // ::after agrandit la zone tactile à 44 px sans changer l'apparence
            className={`relative flex min-w-11 items-center justify-center gap-1.5 rounded-full px-3 py-1.5 text-[13px] font-semibold after:absolute after:inset-x-0 after:-inset-y-2 ${colors}`}
          >
            <Flag locale={locale} />
            {locale.toUpperCase()}
          </Link>
        );
      })}
    </div>
  );
}

/** Version mobile : une pastille avec la langue active, qui mène à l'autre langue. */
export function LanguageToggle({ label }: { label: string }) {
  const current = useLocale();
  const getTarget = useSwitchTarget();
  const other = current === "fr" ? "en" : "fr";

  return (
    <Link
      href={getTarget(other)}
      locale={other}
      hrefLang={other}
      aria-label={label}
      className="flex min-h-11 items-center gap-1.5 rounded-full border border-line-strong px-3 text-[13px] font-semibold text-ink"
    >
      <Flag locale={current} />
      {current.toUpperCase()}
    </Link>
  );
}
