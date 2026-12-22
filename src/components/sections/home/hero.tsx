import { useTranslations } from "next-intl";
import { ArrowDown } from "lucide-react";
import type { CSSProperties } from "react";
import { ButtonLink } from "@/components/ui/button-link";
import { buttonClass } from "@/components/ui/button-styles";
import { SanityImage } from "@/components/ui/sanity-image";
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
        className="fill-accent-dark stroke-white stroke-4"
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
    <div className="medallion-strip group -mt-8 flex w-28 flex-col justify-end rounded-b-full bg-accent-dark p-1.5 pt-0 md:-mt-16 md:w-60 md:p-3 md:pt-0 lg:w-72 lg:p-4 lg:pt-0">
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
                  ? "text-[11px] leading-tight font-semibold md:text-base lg:text-lg"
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
            sizes="(min-width: 1024px) 256px, (min-width: 768px) 216px, 100px"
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
      <section className="relative isolate overflow-hidden bg-accent text-white">
        {/*
         * Mobile : l'accueil à gauche du médaillon, le nom sur toute la largeur
         * en dessous. Ordinateur : le texte à gauche, le médaillon à droite.
         */}
        <div className="site-container grid grid-cols-[minmax(0,1fr)_auto] gap-x-5 gap-y-5 pt-8 pb-10 md:gap-x-12 md:gap-y-7 md:pt-16 md:pb-20 lg:gap-x-20">
          <p
            style={{ "--i": 0 } as CSSProperties}
            className="rise-item col-start-1 row-start-1 self-center text-lg leading-snug font-semibold md:self-end md:text-[22px]"
          >
            {welcome}
          </p>
          <h1
            style={{ "--i": 1 } as CSSProperties}
            className="rise-item display col-span-2 row-start-2 text-[clamp(2rem,10.4vw,2.75rem)] leading-[1.08] whitespace-nowrap md:col-span-1 md:text-[min(5.2vw,4rem)]"
          >
            {name}
          </h1>
          <div
            style={{ "--i": 2 } as CSSProperties}
            className="rise-item col-span-2 row-start-3 flex flex-col gap-4 md:col-span-1 md:gap-5"
          >
            <p className="text-[17px] font-semibold md:text-[19px]">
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
              <p className="max-w-140 text-[15px] leading-[1.7] whitespace-pre-line text-on-accent md:text-[17px] md:leading-[1.75]">
                {intro}
              </p>
            )}
            <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:flex-wrap">
              <ButtonLink href="/contact" variant="light">
                {tNav("contactMe")}
              </ButtonLink>
              <a href="#expertise" className={buttonClass("onDark")}>
                {t("discoverExpertise")}
                <span
                  aria-hidden="true"
                  className="flex size-9 shrink-0 items-center justify-center rounded-full bg-white text-accent transition-transform duration-200 group-hover:translate-y-0.5"
                >
                  <ArrowDown size={18} />
                </span>
              </a>
            </div>
          </div>
          {photo && (
            <div className="col-start-2 row-start-1 flex justify-end md:row-span-3 md:justify-center">
              <Medallion photo={photo} alt={photo.alt ?? name} titles={titles} />
            </div>
          )}
        </div>
      </section>
      <div className="absolute right-(--frame-pad) bottom-0 z-1 hidden translate-y-1/3 lg:block">
        <Seal titles={domains} />
      </div>
    </div>
  );
}
