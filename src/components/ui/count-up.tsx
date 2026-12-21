"use client";

import { useFormatter } from "next-intl";
import { useEffect, useRef } from "react";

const DURATION_MS = 600;

/**
 * Chiffre qui défile de 0 à sa valeur, une seule fois, quand il apparaît.
 * Le serveur affiche déjà la valeur finale : rien ne manque sans JavaScript.
 */
export function CountUp({ value }: { value: number }) {
  const format = useFormatter();
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (
      !element ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      return;
    }
    // Déjà à l'écran au chargement : on n'y touche pas
    const { top, bottom } = element.getBoundingClientRect();
    if (top < window.innerHeight && bottom > 0) return;

    const write = (n: number) => {
      element.textContent = format.number(n);
    };
    let frame = 0;
    write(0);
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting) return;
      observer.disconnect();
      const start = performance.now();
      const tick = (now: number) => {
        const progress = Math.min((now - start) / DURATION_MS, 1);
        write(Math.round(value * (1 - (1 - progress) ** 3)));
        if (progress < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    });
    observer.observe(element);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      write(value);
    };
  }, [format, value]);

  return <span ref={ref}>{format.number(value)}</span>;
}
