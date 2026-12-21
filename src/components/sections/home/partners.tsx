import Image from "next/image";
import { urlFor } from "@/lib/sanity/image";
import type { Partner } from "@/lib/sanity/types";

export function Partners({ title, items }: { title: string; items: Partner[] }) {
  return (
    <section className="site-container flex flex-col items-center gap-8 py-10 md:py-16">
      <h2 className="eyebrow text-center">{title}</h2>
      <ul data-reveal="stagger" className="flex flex-wrap items-center justify-center gap-x-12 gap-y-8">
        {items.map(({ _key, name, url, logo }) => {
          const image = (
            <Image
              src={urlFor(logo).width(320).fit("max").url()}
              alt={name}
              width={160}
              height={64}
              className="h-12 w-auto max-w-40 object-contain md:h-16"
            />
          );
          return (
            <li key={_key}>
              {url ? (
                <a href={url} target="_blank" rel="noopener noreferrer" className="block">
                  {image}
                </a>
              ) : (
                image
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
