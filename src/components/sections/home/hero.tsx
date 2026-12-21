import { useTranslations } from "next-intl";
import type { CSSProperties } from "react";
import { ButtonLink } from "@/components/ui/button-link";
import { SanityImage } from "@/components/ui/sanity-image";
import { TitleText } from "@/components/ui/title-text";
import type {
  BottomCorners,
  SanityImage as Photo,
  PhotoStyle,
} from "@/lib/sanity/types";

type Props = {
  welcome: string;
  name: string;
  jobTitle: string;
  intro?: string | null;
  photo?: Photo | null;
  photoStyle?: PhotoStyle | null;
  bottomCorners?: BottomCorners | null;
};

const cornerClass: Record<BottomCorners, string> = {
  both: "rounded-b-[2.5rem] md:rounded-b-[5rem]",
  left: "rounded-bl-[2.5rem] md:rounded-bl-[5rem]",
  right: "rounded-br-[2.5rem] md:rounded-br-[5rem]",
  none: "",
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

type PortraitProps = { photo: Photo; alt: string };

const portraitSizes = "(min-width: 1024px) 480px, (min-width: 768px) 42vw, 80vw";
const circleSizes = "(min-width: 768px) 240px, 40vw";

/** Cercle clair d'où la tête dépasse : le bas de la photo suit l'arrondi. */
function CirclePortrait({ photo, alt }: PortraitProps) {
  return (
    <div className="w-[39%] max-w-[15rem] pt-[7%] pb-4 md:w-1/2 md:pb-0">
      <div className="relative aspect-square">
        <div className="absolute inset-0 rounded-full bg-tint" />
        <div className="absolute inset-x-0 bottom-0 h-[116%] overflow-hidden rounded-b-full">
          <SanityImage
            image={photo}
            alt={alt}
            width={960}
            height={1053}
            sizes={circleSizes}
            preload
            className="size-full object-cover object-bottom"
          />
        </div>
      </div>
    </div>
  );
}

/** Médaillon : la photo dans un rond cerclé de blanc, au bout d'une bande verte. */
function ArchPortrait({ photo, alt }: PortraitProps) {
  return (
    <div className="flex w-[72%] max-w-[26rem] flex-col self-stretch pb-2 md:w-[80%] md:pb-16">
      <div className="flex flex-1 flex-col justify-end rounded-b-full bg-accent p-3 pt-10 md:p-4 md:pt-24">
        <div className="relative aspect-square overflow-hidden rounded-full border-[6px] border-white bg-tint md:border-8">
          <SanityImage
            image={photo}
            alt={alt}
            width={960}
            height={960}
            sizes={portraitSizes}
            preload
            className="absolute inset-0 size-full origin-top scale-[1.12] object-cover object-top"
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
  photoStyle,
  bottomCorners,
}: Props) {
  const t = useTranslations("Home");
  const tNav = useTranslations("Navigation");
  const words = name.trim().split(/\s+/);
  const Portrait = photoStyle === "arch" ? ArchPortrait : CirclePortrait;

  return (
    <div className="relative">
      <section
        className={`relative isolate overflow-hidden bg-accent-dark text-white ${cornerClass[bottomCorners ?? "both"]}`}
      >
        <div className="site-container grid md:min-h-[38rem] md:grid-cols-2 md:gap-10 lg:min-h-[44rem] lg:gap-16">
          {photo && (
            <div className="flex justify-center md:order-2 md:items-center">
              <Portrait photo={photo} alt={photo.alt ?? name} />
            </div>
          )}
          <div className="hero-rise flex flex-col gap-6 pt-8 pb-12 md:justify-center md:gap-8 md:py-20">
            <p className="eyebrow text-accent-bright">{welcome}</p>
            <h1
              style={{ "--i": 1 } as CSSProperties}
              className="display pt-[0.12em] text-[clamp(4rem,18vw,11.5rem)] leading-[0.86] md:text-[min(9vw,8.5rem)]"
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
              className="flex flex-col gap-5 md:gap-6"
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
        </div>
      </section>
      <div className="absolute bottom-0 left-1/2 z-1 hidden -translate-x-1/2 translate-y-1/2 md:block">
        <Seal text={jobTitle} />
      </div>
    </div>
  );
}
