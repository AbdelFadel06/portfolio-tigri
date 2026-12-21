"use client";

import { Link, usePathname } from "@/i18n/navigation";
import type { NavLink } from "@/lib/nav-items";

export function MainNav({ label, links }: { label: string; links: NavLink[] }) {
  const pathname = usePathname();

  return (
    <nav
      aria-label={label}
      className="hidden gap-6 text-[13px] font-semibold tracking-[.06em] whitespace-nowrap uppercase nav:flex"
    >
      {/* Le bouton « Me contacter », juste à côté, mène déjà à la page Contact */}
      {links.filter(({ href }) => href !== "/contact").map(({ href, label }) => {
        // « Actualités » reste active sur un article
        const active =
          pathname === href || (href !== "/" && pathname.startsWith(`${href}/`));
        return (
          <Link
            key={href}
            href={href}
            aria-current={active ? "page" : undefined}
            className={`border-b-2 py-3 transition-colors duration-200 ${
              active
                ? "border-accent text-accent"
                : "border-transparent text-ink hover:text-accent"
            }`}
          >
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
