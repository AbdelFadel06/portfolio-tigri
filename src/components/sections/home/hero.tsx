import { useTranslations } from "next-intl";
import { ButtonLink } from "@/components/ui/button-link";
import { SanityImage } from "@/components/ui/sanity-image";
import type { SanityImage as Photo } from "@/lib/sanity/types";

type Props = {
  welcome: string;
  name: string;
  jobTitle: string;
  intro?: string | null;
  photo?: Photo | null;
};

export function Hero({ welcome, name, jobTitle, intro, photo }: Props) {
  const t = useTranslations("Home");
  const tNav = useTranslations("Navigation");

  return (
    <section className="bg-linear-to-b from-tint to-white">
      <div className="site-container flex flex-col gap-7 pt-7 pb-10 md:flex-row-reverse md:items-center md:justify-between md:gap-16 md:py-24">
        {photo && (
          <div className="relative md:w-105 md:shrink md:basis-2/5">
            <div className="absolute inset-[24px_-24px_-24px_24px] hidden rounded-[28px] bg-portrait md:block" />
            <SanityImage
              image={photo}
              alt={photo.alt ?? name}
              width={840}
              height={1050}
              sizes="(min-width: 1200px) 420px, (min-width: 768px) 40vw, 100vw"
              preload
              className="relative aspect-square w-full rounded-3xl object-cover md:aspect-4/5 md:rounded-[28px]"
            />
          </div>
        )}
        <div className="flex min-w-0 flex-1 flex-col gap-4.5 md:gap-5.5">
          <p className="eyebrow">{welcome}</p>
          <h1 className="font-serif text-[42px] leading-[1.04] font-medium tracking-[-.02em] lg:text-[68px]">
            {name}
          </h1>
          <p className="text-[17px] font-medium text-ink-soft lg:text-[22px]">
            {jobTitle}
          </p>
          {intro && (
            <p className="max-w-140 text-[15px] leading-[1.7] whitespace-pre-line text-muted md:text-[17px]">
              {intro}
            </p>
          )}
          <div className="flex flex-col gap-2.5 pt-2 sm:flex-row sm:flex-wrap sm:gap-3.5">
            <ButtonLink href="/contact">{tNav("contactMe")}</ButtonLink>
            <ButtonLink href="/actualites" variant="outline">
              {t("seeNews")} →
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
