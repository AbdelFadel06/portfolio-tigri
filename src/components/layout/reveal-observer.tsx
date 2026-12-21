"use client";

import { useEffect } from "react";
import { usePathname } from "@/i18n/navigation";

const STAGGER_MS = 70;
const MAX_STEPS = 6;

/**
 * Apparition au défilement. Sans JavaScript, tout reste visible : le masquage
 * n'existe qu'une fois la classe « reveal-ready » posée ici. Ce qui est déjà à
 * l'écran au chargement est montré sans animation, pour éviter un clignement.
 */
export function RevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.setAttribute("data-revealed", "in");
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );

    const elements = document.querySelectorAll("[data-reveal]:not([data-revealed])");
    for (const element of elements) {
      if (element.getAttribute("data-reveal") === "stagger") {
        Array.from(element.children).forEach((child, index) =>
          (child as HTMLElement).style.setProperty(
            "--reveal-delay",
            `${Math.min(index, MAX_STEPS) * STAGGER_MS}ms`,
          ),
        );
      }
      const { top, bottom } = element.getBoundingClientRect();
      if (top < window.innerHeight && bottom > 0) {
        element.setAttribute("data-revealed", "now");
      } else {
        observer.observe(element);
      }
    }
    document.documentElement.classList.add("reveal-ready");

    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
