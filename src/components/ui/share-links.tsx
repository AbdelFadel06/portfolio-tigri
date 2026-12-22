import { useTranslations } from "next-intl";
import { CopyLinkButton } from "./copy-link-button";

export const shareItemClass =
  "inline-flex min-h-11 items-center gap-2 rounded-full border border-line-strong px-4.5 text-sm font-semibold transition-colors duration-200 hover:border-accent";

export type ShareItem = {
  name: string;
  href: string;
  /** Nom accessible : précise l'ouverture dans un nouvel onglet */
  label?: string;
};

/**
 * Liens de partage vers une page du site : de simples liens, sans script de
 * réseau social, donc sans traceur.
 */
export function useShareItems(url: string, title: string): ShareItem[] {
  const t = useTranslations("Share");
  const encodedUrl = encodeURIComponent(url);
  const networks = [
    {
      name: t("linkedin"),
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
    },
    {
      name: t("facebook"),
      href: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
    },
    {
      name: t("whatsapp"),
      href: `https://wa.me/?text=${encodeURIComponent(`${title} ${url}`)}`,
    },
  ];
  return [
    ...networks.map((network) => ({
      ...network,
      label: t("newTab", { network: network.name }),
    })),
    {
      name: t("email"),
      href: `mailto:?subject=${encodeURIComponent(title)}&body=${encodedUrl}`,
    },
  ];
}

export function ShareLinks({
  url,
  title,
  compact,
}: {
  url: string;
  title: string;
  /** Sur une ligne, sans filet ni titre au-dessus : en tête de page */
  compact?: boolean;
}) {
  const t = useTranslations("Share");
  const items = useShareItems(url, title);

  return (
    <section
      className={
        compact
          ? "flex flex-wrap items-center gap-x-4 gap-y-3"
          : "flex flex-col gap-4 border-t border-line pt-8"
      }
    >
      <h2 className={compact ? "text-sm font-semibold text-subtle" : "text-lg font-semibold"}>
        {t("title")}
      </h2>
      <ul className="flex flex-wrap gap-2.5">
        {items.map(({ name, href, label }) => (
          <li key={name}>
            <a
              href={href}
              {...(label && { target: "_blank", rel: "noopener noreferrer", "aria-label": label })}
              className={shareItemClass}
            >
              {name}
            </a>
          </li>
        ))}
        <li>
          <CopyLinkButton
            url={url}
            label={t("copy")}
            copiedLabel={t("copied")}
            className={shareItemClass}
          />
        </li>
      </ul>
    </section>
  );
}
