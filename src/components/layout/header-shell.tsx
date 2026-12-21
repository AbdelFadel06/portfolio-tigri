"use client";

import { useEffect, useState, type ReactNode } from "react";

const COMPACT_AFTER = 80;

/**
 * En-tête sticky, compact après 80 px de défilement. La hauteur extérieure reste
 * fixe : seule la barre intérieure rétrécit, la page ne saute donc pas.
 */
export function HeaderShell({ children }: { children: ReactNode }) {
  const [compact, setCompact] = useState(false);

  useEffect(() => {
    const onScroll = () => setCompact(window.scrollY > COMPACT_AFTER);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="pointer-events-none sticky top-0 z-10 h-18 nav:h-24">
      <div
        className={`pointer-events-auto border-b transition-[height,background-color,border-color] duration-300 ${
          compact
            ? "h-15 border-line bg-white/85 backdrop-blur-md nav:h-16"
            : "h-full border-transparent bg-white"
        }`}
      >
        {children}
      </div>
    </header>
  );
}
