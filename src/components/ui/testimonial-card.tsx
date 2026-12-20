import type { Testimonial } from "@/lib/sanity/types";
import { SanityImage } from "./sanity-image";

export function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  const { name, role, organization, photo, quote, quoteLanguage } = testimonial;

  return (
    <figure className="flex h-full flex-col gap-5 rounded-[22px] border border-line bg-white p-6.5 md:gap-6 md:rounded-3xl md:p-9">
      <svg width="34" height="34" viewBox="0 0 24 24" aria-hidden="true" className="fill-quote">
        <path d="M7 17c-2.2 0-4-1.8-4-4 0-3.3 2.2-6.4 5.4-7.6l.6 1.4C7 7.7 6 9.2 6 10.5c.3-.1.6-.1 1-.1 2.2 0 3.5 1.5 3.5 3.3S9.2 17 7 17zm10 0c-2.2 0-4-1.8-4-4 0-3.3 2.2-6.4 5.4-7.6l.6 1.4c-2 .9-3 2.4-3 3.7.3-.1.6-.1 1-.1 2.2 0 3.5 1.5 3.5 3.3S19.2 17 17 17z" />
      </svg>
      <blockquote
        lang={quoteLanguage}
        className="font-serif text-lg leading-[1.55] whitespace-pre-line md:text-[21px]"
      >
        {quote}
      </blockquote>
      <figcaption className="mt-auto flex items-center gap-3.5">
        {photo && (
          <SanityImage
            image={photo}
            alt=""
            width={96}
            height={96}
            sizes="48px"
            className="size-12 rounded-full object-cover"
          />
        )}
        <div>
          <p className="text-[15px] font-semibold">{name}</p>
          <p className="text-sm text-subtle">
            {[role, organization].filter(Boolean).join(", ")}
          </p>
        </div>
      </figcaption>
    </figure>
  );
}
