import type { Testimonial } from "@/lib/sanity/types";
import { SanityImage } from "./sanity-image";

/** « Aïcha D. » → « AD » : deux lettres au plus, pour l'avatar */
function getInitials(name: string) {
  return name
    .split(/\s+/)
    .map((word) => word.match(/\p{L}/u)?.[0] ?? "")
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  const { name, role, organization, photo, quote, quoteLanguage } = testimonial;

  return (
    <figure className="flex h-full flex-col gap-6 border border-line bg-white p-6 md:gap-8 md:p-10">
      <svg width="56" height="56" viewBox="0 0 24 24" aria-hidden="true" className="fill-accent">
        <path d="M7 17c-2.2 0-4-1.8-4-4 0-3.3 2.2-6.4 5.4-7.6l.6 1.4C7 7.7 6 9.2 6 10.5c.3-.1.6-.1 1-.1 2.2 0 3.5 1.5 3.5 3.3S9.2 17 7 17zm10 0c-2.2 0-4-1.8-4-4 0-3.3 2.2-6.4 5.4-7.6l.6 1.4c-2 .9-3 2.4-3 3.7.3-.1.6-.1 1-.1 2.2 0 3.5 1.5 3.5 3.3S19.2 17 17 17z" />
      </svg>
      <blockquote
        lang={quoteLanguage}
        className="text-lg leading-[1.6] font-medium whitespace-pre-line md:text-xl"
      >
        {quote}
      </blockquote>
      <figcaption className="mt-auto flex items-center gap-4 border-t border-line pt-6">
        {photo ? (
          <SanityImage
            image={photo}
            alt=""
            width={112}
            height={112}
            sizes="56px"
            className="size-14 shrink-0 rounded-full object-cover"
          />
        ) : (
          <span
            aria-hidden="true"
            className="display flex size-14 shrink-0 items-center justify-center rounded-full bg-accent text-[22px] text-white"
          >
            {getInitials(name)}
          </span>
        )}
        <div className="flex flex-col gap-1">
          <p className="display text-[22px]">{name}</p>
          <p className="text-xs font-semibold tracking-[.08em] text-subtle uppercase">
            {[role, organization].filter(Boolean).join(" · ")}
          </p>
        </div>
      </figcaption>
    </figure>
  );
}
