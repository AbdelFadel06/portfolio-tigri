"use client";

import { Check, ChevronDown } from "lucide-react";
import { useRef } from "react";
import { Link, type Href } from "@/i18n/navigation";
import { useCloseDetails } from "./use-close-details";

export type FilterItem = { name: string; href: Href; active: boolean };

type Props = {
  /** Nom du groupe de filtres pour les lecteurs d'écran */
  label: string;
  /** Mot affiché devant le choix actuel : « Catégorie : Toutes » */
  prefix: string;
  items: FilterItem[];
};

/**
 * Menu déroulant de filtres. Chaque filtre reste un lien avec sa propre
 * adresse ; <details> ouvre et ferme la liste sans JavaScript. Le script ne
 * fait que la refermer : clic à l'extérieur, touche Échap, changement de page.
 */
export function FilterNav({ label, prefix, items }: Props) {
  const ref = useRef<HTMLDetailsElement>(null);
  const current = items.find(({ active }) => active) ?? items[0];
  useCloseDetails(ref);

  return (
    <nav aria-label={label}>
      <details ref={ref} className="group relative inline-block">
        <summary className="flex min-h-12 cursor-pointer list-none items-center gap-3 rounded-full border border-line-strong bg-white py-2 pr-2 pl-5 text-[13px] font-semibold transition-colors duration-200 hover:border-accent group-open:border-accent [&::-webkit-details-marker]:hidden">
          <span className="text-subtle">{prefix} :</span>
          <span className="text-ink">{current.name}</span>
          <span className="flex size-8 items-center justify-center rounded-full bg-badge text-accent">
            <ChevronDown
              size={16}
              aria-hidden="true"
              className="transition-transform duration-200 group-open:rotate-180"
            />
          </span>
        </summary>
        <ul className="filter-menu absolute top-full left-0 z-20 mt-2 flex max-h-80 w-max min-w-full max-w-[min(22rem,calc(100vw-2.5rem))] flex-col overflow-y-auto border border-line bg-white py-2 shadow-[0_18px_40px_-12px_rgb(20_35_46/0.25)]">
          {items.map(({ name, href, active }) => (
            <li key={name}>
              <Link
                href={href}
                aria-current={active ? "page" : undefined}
                className={`flex min-h-11 items-center justify-between gap-6 px-5 text-[15px] transition-colors duration-200 hover:bg-tint ${
                  active ? "font-semibold text-accent" : "text-ink"
                }`}
              >
                {name}
                {active && <Check size={16} aria-hidden="true" />}
              </Link>
            </li>
          ))}
        </ul>
      </details>
    </nav>
  );
}
