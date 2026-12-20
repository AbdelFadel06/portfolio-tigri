import { useTranslations } from "next-intl";
import { CopyLinkButton } from "./copy-link-button";

const itemClass =
  "inline-flex min-h-11 items-center gap-2 rounded-full border border-line-strong px-4.5 text-sm font-semibold transition-colors duration-200 hover:border-accent";

/** De simples liens : aucun script de réseau social, donc aucun traceur. */
export function ShareLinks({ url, title }: { url: string; title: string }) {
  const t = useTranslations("News.share");
  const encodedUrl = encodeURIComponent(url);
  const networks = [
    {
      name: t("whatsapp"),
      href: `https://wa.me/?text=${encodeURIComponent(`${title} ${url}`)}`,
    },
    {
      name: t("linkedin"),
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
    },
    {
      name: t("facebook"),
      href: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
    },
  ];

  return (
    <section className="flex flex-col gap-4 border-t border-line pt-8">
      <h2 className="text-lg font-semibold">{t("title")}</h2>
      <ul className="flex flex-wrap gap-2.5">
        {networks.map(({ name, href }) => (
          <li key={name}>
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t("newTab", { network: name })}
              className={itemClass}
            >
              {name}
            </a>
          </li>
        ))}
        <li>
          <a
            href={`mailto:?subject=${encodeURIComponent(title)}&body=${encodedUrl}`}
            className={itemClass}
          >
            {t("email")}
          </a>
        </li>
        <li>
          <CopyLinkButton
            url={url}
            label={t("copy")}
            copiedLabel={t("copied")}
            className={itemClass}
          />
        </li>
      </ul>
    </section>
  );
}
