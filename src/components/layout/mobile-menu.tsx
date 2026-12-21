"use client";

import { Menu, X } from "lucide-react";
import { useEffect, useRef, type ReactNode } from "react";
import { TitleText } from "@/components/ui/title-text";
import { Link, usePathname } from "@/i18n/navigation";
import type { NavLink } from "@/lib/nav-items";

type Props = {
  links: NavLink[];
  labels: { menu: string; open: string; close: string; nav: string };
  siteName: string;
  /** Bas du panneau (sélecteur de langue) */
  footer: ReactNode;
};

/** <dialog> natif : piège du focus, touche Échap et premier plan gérés par le navigateur. */
export function MobileMenu({ links, labels, siteName, footer }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const pathname = usePathname();
  const close = () => dialogRef.current?.close();

  // Ferme le menu si l'écran s'élargit (rotation, redimensionnement)
  useEffect(() => {
    const breakpoint = getComputedStyle(document.documentElement)
      .getPropertyValue("--breakpoint-nav")
      .trim();
    const query = window.matchMedia(`(min-width: ${breakpoint || "70rem"})`);
    const onChange = () => query.matches && dialogRef.current?.close();
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  return (
    <div className="nav:hidden">
      <button
        type="button"
        aria-label={labels.open}
        aria-haspopup="dialog"
        onClick={() => dialogRef.current?.showModal()}
        className="flex size-11 items-center justify-center rounded-full bg-accent text-white"
      >
        <Menu size={20} aria-hidden="true" />
      </button>

      <dialog
        ref={dialogRef}
        aria-label={labels.menu}
        className="mobile-menu fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto bg-white text-ink"
      >
        <div className="flex min-h-full flex-col px-5 pb-8">
          <div className="flex h-18 shrink-0 items-center justify-between">
            <span className="display text-2xl">
              <TitleText>{siteName}</TitleText>
            </span>
            <button
              type="button"
              aria-label={labels.close}
              onClick={close}
              className="flex size-11 items-center justify-center rounded-full bg-accent text-white"
            >
              <X size={20} aria-hidden="true" />
            </button>
          </div>
          <nav aria-label={labels.nav} className="flex flex-col py-6">
            {links.map(({ href, label }) => {
              // « Actualités » reste active sur un article
              const active =
                pathname === href || (href !== "/" && pathname.startsWith(`${href}/`));
              return (
                <Link
                  key={href}
                  href={href}
                  onClick={close}
                  aria-current={active ? "page" : undefined}
                  className={`display border-b border-line py-4 text-[40px] ${active ? "text-accent" : "text-ink"}`}
                >
                  {label}
                </Link>
              );
            })}
          </nav>
          <div className="mt-auto pt-6">{footer}</div>
        </div>
      </dialog>
    </div>
  );
}
