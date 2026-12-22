import type { ReactNode } from "react";

type Props = {
  eyebrow?: string | null;
  title: string;
  /** Phrase sous le titre */
  intro?: string;
  /** Bouton « Tout voir », à droite du titre sur grand écran */
  action?: ReactNode;
  centered?: boolean;
};

export const sectionTitleClass =
  "display text-[32px] leading-[1.15] text-balance md:text-[40px]";

export function SectionHeading({ eyebrow, title, intro, action, centered }: Props) {
  return (
    <div
      data-reveal
      className={`flex flex-wrap items-end justify-between gap-x-8 gap-y-5 ${centered ? "md:flex-col md:items-center md:text-center" : ""}`}
    >
      <div className="flex max-w-200 flex-col gap-3 md:gap-4">
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h2 className={sectionTitleClass}>{title}</h2>
        {intro && <p className="text-lg leading-relaxed text-muted">{intro}</p>}
      </div>
      {action}
    </div>
  );
}
