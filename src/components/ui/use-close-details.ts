"use client";

import { useEffect, type RefObject } from "react";
import { usePathname } from "@/i18n/navigation";

/**
 * Referme un menu <details> : clic à l'extérieur, touche Échap (le focus
 * revient sur le bouton), changement de page. L'ouverture reste native.
 */
export function useCloseDetails(ref: RefObject<HTMLDetailsElement | null>) {
  const pathname = usePathname();

  useEffect(() => {
    const details = ref.current;
    if (details) details.open = false;
  }, [pathname, ref]);

  useEffect(() => {
    const close = (event: Event) => {
      const details = ref.current;
      if (!details?.open) return;
      if (event instanceof KeyboardEvent) {
        if (event.key !== "Escape") return;
        details.open = false;
        details.querySelector("summary")?.focus();
      } else if (!details.contains(event.target as Node)) {
        details.open = false;
      }
    };
    document.addEventListener("click", close);
    document.addEventListener("keydown", close);
    return () => {
      document.removeEventListener("click", close);
      document.removeEventListener("keydown", close);
    };
  }, [ref]);
}
