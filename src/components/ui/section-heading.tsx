import type { ReactNode } from "react";

type Props = {
  eyebrow: string;
  title: string;
  /** Lien « Tout voir », à droite du titre sur grand écran */
  action?: ReactNode;
  centered?: boolean;
};

export function SectionHeading({ eyebrow, title, action, centered }: Props) {
  return (
    <div
      className={`flex flex-wrap items-end justify-between gap-x-6 gap-y-2 ${centered ? "md:justify-center md:text-center" : ""}`}
    >
      <div className="flex max-w-160 flex-col gap-3">
        <p className="eyebrow">{eyebrow}</p>
        <h2 className="font-serif text-3xl leading-[1.15] font-medium md:text-[42px]">
          {title}
        </h2>
      </div>
      {action}
    </div>
  );
}
