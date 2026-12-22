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
  typedTitles?: string | null;
};

/** Sceau rond : les domaines (ligne sous le nom) écrits en cercle autour d'une étoile. */
function Seal({ titles }: { titles: string[] }) {
  const radius = 60;
  const label = titles.join(" · ");
  // Un titre court est écrit deux fois, pour faire le tour sans trop d'espace
  const ring = label.length < 24 ? `${label} · ${label} · ` : `${label} · `;
  // Taille de lettre qui fait tenir tout le texte sur le cercle, 13 px au plus
  const fontSize = Math.min(13, (2 * Math.PI * radius) / (ring.length * 0.72));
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
      <text
        style={{ fontSize }}
        className="fill-white font-semibold tracking-[.04em] uppercase"
      >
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

/**
 * Médaillon : la photo dans un rond cerclé de blanc, au bout d'une bande verte
 * qui descend du haut du bandeau. Petit à droite du nom sur mobile.
 */
function Medallion({
  photo,
  alt,
  titles,
}: {
  photo: Photo;
  alt: string;
  titles: string[];
}) {
  return (
    <div className="medallion-strip group -mt-10 flex w-28 flex-col justify-end self-stretch rounded-b-full bg-accent p-1.5 pt-0 md:-mt-24 md:w-64 md:p-3 md:pt-0 lg:-mt-28 lg:w-80 lg:p-4 lg:pt-0">
      {/* Les titres, ensemble, centrés entre le haut de la bande et la photo */}
      <p className="flex min-h-16 flex-1 flex-col items-center justify-center gap-1 py-2 text-center text-white md:min-h-24 md:gap-1.5 md:py-4">
        {titles.map((title, index) => (
          <span key={index} className="contents">
            {index > 0 && (
              <>
                {" "}
                <span
                  aria-hidden="true"
                  className="h-px w-6 bg-accent-bright md:w-10"
                />
              </>
            )}
            <span
              className={
                index === 0
                  ? "display text-[11px] leading-tight font-semibold md:text-[17px] lg:text-xl"
                  : "text-[9.5px] leading-snug font-medium text-on-accent md:text-[13px] lg:text-sm"
              }
            >
              {title}
            </span>
          </span>
        ))}
      </p>
      <div className="medallion-photo relative">
        <span
          aria-hidden="true"
          className="medallion-ripple absolute inset-0 rounded-full border-2 border-accent-bright"
        />
        <div className="relative aspect-square overflow-hidden rounded-full border-[3px] border-white bg-tint md:border-4">
          <SanityImage
            image={photo}
            alt={alt}
            width={640}
            height={640}
            sizes="(min-width: 1024px) 288px, (min-width: 768px) 232px, 100px"
            preload
            className="absolute inset-0 size-full origin-top scale-[1.12] object-cover object-top transition-[scale] duration-500 ease-out group-hover:scale-[1.17]"
          />
        </div>
      </div>
    </div>
  );
}

export function Hero({
  welcome,
  name,
  jobTitle,
  intro,
  photo,
  typedTitles,
}: Props) {
  const t = useTranslations("Home");
  const tNav = useTranslations("Navigation");
  const words = name.trim().split(/\s+/);
  const typed = typedTitles
    ?.split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
  const titles = typed?.length ? typed : [jobTitle];
  // La ligne sous le nom, coupée sur « | », sert aussi au sceau
  const domains = jobTitle
    .split("|")
    .map((part) => part.trim())
    .filter(Boolean);

  return (
    <div className="relative">
      <section className="relative isolate overflow-hidden bg-accent-dark text-white">
        <div className="site-container grid grid-cols-[minmax(0,1fr)_auto] gap-x-4 gap-y-8 pt-10 pb-12 md:grid-cols-2 md:gap-x-10 md:pt-24 md:pb-28 lg:gap-x-16 lg:pt-28 lg:pb-32">
          <div className="hero-rise flex flex-col gap-5 self-center md:gap-8">
            <p className="eyebrow text-accent-bright">{welcome}</p>
            <h1
              style={{ "--i": 1 } as CSSProperties}
              className="display text-[clamp(2.5rem,11.5vw,4rem)] leading-[1.02] md:text-[min(7.5vw,5.75rem)]"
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
          </div>
          {photo && (
            <div className="flex justify-end md:justify-center">
              <Medallion
                photo={photo}
                alt={photo.alt ?? name}
                titles={titles}
              />
            </div>
          )}
          <div className="hero-rise col-span-2 md:col-span-1">
            <div
              style={{ "--i": 2 } as CSSProperties}
              className="flex flex-col gap-5 md:gap-6"
            >
              <p className="text-base font-semibold md:text-lg">
                {domains.map((part, index) => (
                  <span key={index}>
                    {index > 0 && (
                      <>
                        {" "}
                        <span aria-hidden="true" className="px-1 text-accent-bright">
                          |
                        </span>{" "}
                      </>
                    )}
                    {part}
                  </span>
                ))}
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
        </div>
      </section>
      <div className="absolute right-(--frame-pad) bottom-0 z-1 hidden translate-y-1/4 md:block">
        <Seal titles={domains} />
      </div>
    </div>
  );
}
