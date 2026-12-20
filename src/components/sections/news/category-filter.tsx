import { useTranslations } from "next-intl";
import { Link, type Href } from "@/i18n/navigation";
import type { Category } from "@/lib/sanity/types";

export function CategoryFilter({
  categories,
  activeId,
}: {
  categories: Category[];
  activeId: string | null;
}) {
  const t = useTranslations("News");
  const items: { id: string | null; name: string; href: Href }[] = [
    { id: null, name: t("all"), href: "/actualites" },
    ...categories.map(({ _id, name, slug }) => ({
      id: _id,
      name,
      href: { pathname: "/actualites/categorie/[slug]", params: { slug } } as const,
    })),
  ];

  return (
    <nav aria-label={t("filters")}>
      <ul className="flex flex-wrap gap-2.5">
        {items.map(({ id, name, href }) => {
          const active = id === activeId;
          return (
            <li key={id ?? "all"}>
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
          );
        })}
      </ul>
    </nav>
  );
}
