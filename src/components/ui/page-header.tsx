import type { ReactNode } from "react";

type Props = {
  title: string;
  eyebrow?: string;
  intro?: string;
  /** Sous le titre : filtres, par exemple */
  children?: ReactNode;
};

export function PageHeader({ title, eyebrow, intro, children }: Props) {
  return (
    <section className="bg-linear-to-b from-tint to-white">
      <div className="site-container flex flex-col gap-5 pt-10 pb-8 md:pt-24 md:pb-12">
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h1 className="font-serif text-[42px] leading-tight font-medium md:text-6xl">
          {title}
        </h1>
        {intro && <p className="text-[17px] leading-relaxed text-muted">{intro}</p>}
        {children && <div className="pt-3">{children}</div>}
      </div>
    </section>
  );
}
