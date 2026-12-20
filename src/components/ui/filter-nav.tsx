import { Link, type Href } from "@/i18n/navigation";

export type FilterItem = { name: string; href: Href; active: boolean };

/** Filtres sous forme de liens : chaque filtre a son adresse et marche sans JavaScript. */
export function FilterNav({ label, items }: { label: string; items: FilterItem[] }) {
  return (
    <nav aria-label={label}>
      <ul className="flex flex-wrap gap-2.5">
        {items.map(({ name, href, active }) => (
          <li key={name}>
            <Link
              href={href}
              aria-current={active ? "true" : undefined}
              className={`inline-flex min-h-11 items-center rounded-full border px-5 text-sm font-semibold transition-colors duration-200 ${
                active
                  ? "border-ink bg-ink text-white"
                  : "border-line-strong bg-white hover:border-accent"
              }`}
            >
              {name}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
