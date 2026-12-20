"use client";

import { Link, usePathname } from "@/i18n/navigation";
import type { NavLink } from "@/lib/nav-items";

export function MainNav({ label, links }: { label: string; links: NavLink[] }) {
  const pathname = usePathname();

  return (
    <nav aria-label={label} className="hidden gap-7 text-[15px] nav:flex">
      {links.map(({ href, label }) => {
        // « Actualités » reste active sur un article
        const active =
          pathname === href || (href !== "/" && pathname.startsWith(`${href}/`));
        return (
          <Link
            key={href}
            href={href}
            aria-current={active ? "page" : undefined}
            className={`border-b-2 py-2.5 transition-colors duration-200 ${
              active
                ? "border-accent font-semibold text-ink"
                : "border-transparent text-muted hover:text-ink"
            }`}
          >
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
