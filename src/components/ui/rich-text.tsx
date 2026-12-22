import {
  PortableText,
  type PortableTextBlock,
  type PortableTextComponents,
} from "next-sanity";
import type { SanityImageSource } from "@sanity/image-url";
import { getImageSize } from "@/lib/sanity/image";
import { SanityImage } from "./sanity-image";

const components: PortableTextComponents = {
  block: {
    normal: ({ children }) => <p>{children}</p>,
    h2: ({ children }) => (
      <h2 className="display pt-4 text-[26px] leading-[1.25] text-ink md:text-[32px]">
        {children}
      </h2>
    ),
    h3: ({ children }) => (
      <h3 className="pt-2 text-xl font-semibold text-ink">{children}</h3>
    ),
    blockquote: ({ children }) => (
      <blockquote className="border-l-4 border-accent pl-5 text-xl leading-relaxed font-medium text-ink">
        {children}
      </blockquote>
    ),
  },
  list: {
    bullet: ({ children }) => (
      <ul className="flex list-disc flex-col gap-2 pl-5">{children}</ul>
    ),
    number: ({ children }) => (
      <ol className="flex list-decimal flex-col gap-2 pl-5">{children}</ol>
    ),
  },
  marks: {
    link: ({ value, children }) => {
      const external = /^https?:/.test(value?.href ?? "");
      return (
        <a
          href={value?.href}
          className="text-accent underline underline-offset-4 hover:text-accent-dark"
          {...(external && { target: "_blank", rel: "noopener noreferrer" })}
        >
          {children}
        </a>
      );
    },
  },
  types: {
    imageWithAlt: ({
      value,
    }: {
      value: SanityImageSource & { asset?: unknown; alt?: string; caption?: string };
    }) =>
      value.asset ? (
        <figure className="flex flex-col items-start gap-2 py-2">
          <SanityImage
            image={value}
            alt={value.alt ?? ""}
            {...getImageSize(value)}
            sizes="(min-width: 768px) 720px, 100vw"
            // Une photo verticale ne dépasse pas la hauteur de l'écran
            className="h-auto max-h-[80vh] w-auto max-w-full"
          />
          {value.caption && (
            <figcaption className="text-sm text-subtle">{value.caption}</figcaption>
          )}
        </figure>
      ) : null,
  },
};

export function RichText({ value }: { value: PortableTextBlock[] }) {
  return (
    <div className="flex max-w-180 flex-col gap-5 text-[17px] leading-[1.7] text-muted">
      <PortableText value={value} components={components} />
    </div>
  );
}
