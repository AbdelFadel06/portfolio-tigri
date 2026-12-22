"use client";

import { Share2 } from "lucide-react";
import { useRef } from "react";
import { CopyLinkButton } from "./copy-link-button";
import type { ShareItem } from "./share-links";
import { useCloseDetails } from "./use-close-details";

type Props = {
  /** Adresse partagée : la page de la ressource sur le site */
  url: string;
  items: ShareItem[];
  labels: { share: string; shareLabel: string; copy: string; copied: string };
  className: string;
};

const itemClass =
  "flex min-h-11 w-full items-center gap-2 px-5 text-left text-[15px] text-ink transition-colors duration-200 hover:bg-tint";

/** Bouton « Partager » qui déroule les réseaux, sans JavaScript pour l'ouvrir. */
export function ShareMenu({ url, items, labels, className }: Props) {
  const ref = useRef<HTMLDetailsElement>(null);
  useCloseDetails(ref);

  return (
    <details ref={ref} className="group relative max-sm:w-full">
      <summary
        aria-label={labels.shareLabel}
        className={`${className} cursor-pointer list-none group-open:border-accent [&::-webkit-details-marker]:hidden`}
      >
        <Share2 size={16} aria-hidden="true" />
        {labels.share}
      </summary>
      <ul className="filter-menu absolute bottom-full left-0 z-20 mb-2 flex w-max min-w-full flex-col border border-line bg-white py-2 shadow-[0_18px_40px_-12px_rgb(20_35_46/0.25)]">
        {items.map(({ name, href, label }) => (
          <li key={name}>
            <a
              href={href}
              {...(label && { target: "_blank", rel: "noopener noreferrer", "aria-label": label })}
              className={itemClass}
            >
              {name}
            </a>
          </li>
        ))}
        <li>
          <CopyLinkButton
            url={url}
            label={labels.copy}
            copiedLabel={labels.copied}
            className={itemClass}
          />
        </li>
      </ul>
    </details>
  );
}
