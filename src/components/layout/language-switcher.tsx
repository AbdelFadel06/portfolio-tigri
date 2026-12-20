"use client";

import { useLocale, type Locale } from "next-intl";
import { Flag } from "@/components/ui/flag";
import { Link, usePathname } from "@/i18n/navigation";
import { routing, type StaticPathname } from "@/i18n/routing";

/**
 * Page à ouvrir dans l'autre langue. Sur un article, la liste des actualités ;
 * l'étape 4 ajoutera le lien direct vers la traduction.
 */
function useSwitchTarget(): StaticPathname {
  const pathname = usePathname();
  return pathname === "/actualites/[slug]" ? "/actualites" : pathname;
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
  const target = useSwitchTarget();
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
            : "bg-ink text-white"
          : dark
            ? "text-on-dark-strong"
            : "text-ink";
        return (
          <Link
            key={locale}
            href={target}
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
  const target = useSwitchTarget();
  const other = current === "fr" ? "en" : "fr";

  return (
    <Link
      href={target}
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
