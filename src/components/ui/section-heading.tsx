import type { ReactNode } from "react";
import { TitleText } from "./title-text";

type Props = {
  eyebrow: string;
  title: string;
  /** Bouton « Tout voir », à droite du titre sur grand écran */
  action?: ReactNode;
  centered?: boolean;
};

export const sectionTitleClass =
  "display text-[40px] text-balance md:text-[56px] lg:text-[64px]";

export function SectionHeading({ eyebrow, title, action, centered }: Props) {
  return (
    <div
      data-reveal
      className={`flex flex-wrap items-end justify-between gap-x-8 gap-y-5 ${centered ? "md:flex-col md:items-center md:text-center" : ""}`}
    >
      <div className="flex max-w-200 flex-col gap-3 md:gap-4">
        <p className="eyebrow">{eyebrow}</p>
        <h2 className={sectionTitleClass}>
          <TitleText>{title}</TitleText>
        </h2>
      </div>
      {action}
    </div>
  );
}
