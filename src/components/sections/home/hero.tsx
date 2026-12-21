import { useTranslations } from "next-intl";
import type { CSSProperties } from "react";
import { ButtonLink } from "@/components/ui/button-link";
import { SanityImage } from "@/components/ui/sanity-image";
import { TitleText } from "@/components/ui/title-text";
import type { SanityImage as Photo } from "@/lib/sanity/types";

type Props = {
  welcome: string;
  name: string;
  jobTitle: string;
  intro?: string | null;
  photo?: Photo | null;
};

/** Sceau rond : le titre professionnel écrit en cercle autour d'une étoile. */
function Seal({ text }: { text: string }) {
  const radius = 56;
  const label = text.replace(/\s*\|\s*/g, " · ");
  // Un titre court est écrit deux fois, pour faire le tour sans trop d'espace
  const ring = label.length < 30 ? `${label} · ${label} · ` : `${label} · `;
  return (
    <svg
      viewBox="0 0 160 160"
      aria-hidden="true"
      className="size-36 lg:size-40"
    >
      <circle
        cx="80"
        cy="80"
        r="78"
        className="fill-accent stroke-white stroke-4"
      />
      <path
        id="seal-path"
        fill="none"
        d={`M80,80 m-${radius},0 a${radius},${radius} 0 1,1 ${radius * 2},0 a${radius},${radius} 0 1,1 -${radius * 2},0`}
      />
      <text className="fill-white text-[11px] font-semibold tracking-[.08em] uppercase">
        <textPath
          href="#seal-path"
          textLength={2 * Math.PI * radius}
          lengthAdjust="spacing"
        >
          {ring}
        </textPath>
      </text>
      <path
        d="M80 58c1.6 13 7 20.4 22 22-15 1.6-20.4 9-22 22-1.6-13-7-20.4-22-22 15-1.6 20.4-9 22-22z"
        className="fill-white"
      />
    </svg>
  );
}

export function Hero({ welcome, name, jobTitle, intro, photo }: Props) {
  const t = useTranslations("Home");
  const tNav = useTranslations("Navigation");
  const words = name.trim().split(/\s+/);

  return (
    <div className="relative">
      <section className="relative isolate overflow-hidden bg-accent-dark text-white">
        {photo && (
          <div className="relative md:absolute md:inset-y-0 md:right-0 md:w-1/2">
            {/* Halo clair derrière le visage, pour détacher la photo du fond */}
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-3/4 bg-[radial-gradient(closest-side,--theme(--color-accent/70%),transparent)]"
            />
            <SanityImage
              image={photo}
              alt={photo.alt ?? name}
              width={960}
              height={1053}
              sizes="(min-width: 768px) 50vw, 100vw"
              preload
              className="relative h-auto w-full md:h-full md:object-contain md:object-bottom md:mask-l-from-85% md:mask-l-to-100%"
            />
            {/* Fondu vers le vert en bas de la photo, sur mobile, où le texte suit */}
            <div className="absolute inset-0 bg-linear-to-t from-accent-dark via-transparent via-30% to-transparent md:hidden" />
          </div>
        )}
        <div className="hero-rise site-container relative flex flex-col gap-6 pt-2 pb-10 md:min-h-[38rem] md:justify-end md:gap-8 md:py-16 lg:min-h-[44rem]">
          <p className="eyebrow text-accent-bright">{welcome}</p>
          <h1
            style={{ "--i": 1 } as CSSProperties}
            className="display pt-[0.12em] text-[clamp(4rem,18vw,11.5rem)] leading-[0.86] md:text-[min(10vw,9rem)]"
          >
            {words.map((word, index) => (
              <span key={index} className="block">
                {index === words.length - 1 ? (
                  <TitleText dotClassName="text-accent-bright">
                    {word}
                  </TitleText>
                ) : (
                  word
                )}
              </span>
            ))}
          </h1>
          <div
            style={{ "--i": 2 } as CSSProperties}
            className="flex flex-col gap-5 md:max-w-[46%] md:gap-6"
          >
            <p className="text-sm font-semibold tracking-[.1em] uppercase">
              {jobTitle}
            </p>
            {intro && (
              <p className="text-[15px] leading-[1.7] whitespace-pre-line text-on-accent md:text-[17px]">
                {intro}
              </p>
            )}
            <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:flex-wrap">
              <ButtonLink href="/contact" variant="light">
                {tNav("contactMe")}
              </ButtonLink>
              <ButtonLink href="/actualites">{t("seeNews")}</ButtonLink>
            </div>
          </div>
        </div>
      </section>
      <div className="absolute bottom-0 left-1/2 z-1 hidden -translate-x-1/2 translate-y-1/2 md:block">
        <Seal text={jobTitle} />
      </div>
    </div>
  );
}
