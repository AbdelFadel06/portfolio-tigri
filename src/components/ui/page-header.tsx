import type { ReactNode } from "react";
import { TitleText } from "./title-text";

type Props = {
  title: string;
  eyebrow?: string;
  intro?: string;
  /** Sous le titre : filtres, par exemple */
  children?: ReactNode;
};

export const pageTitleClass = "display text-[40px] leading-[1.1] text-balance md:text-[60px] md:leading-[1.08]";

export function PageHeader({ title, eyebrow, intro, children }: Props) {
  return (
    <section className="site-container flex flex-col gap-5 pt-10 pb-8 md:gap-6 md:pt-20 md:pb-14">
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h1 className={pageTitleClass}>
        <TitleText>{title}</TitleText>
      </h1>
      {intro && (
        <p className="max-w-160 text-[17px] leading-relaxed text-muted md:text-lg">{intro}</p>
      )}
      {children && <div className="pt-3">{children}</div>}
    </section>
  );
}
