import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { getNavItems } from "@/lib/nav-items";
import { getSiteIdentity } from "@/lib/site-identity";
import { LanguageSwitcher } from "./language-switcher";

const linkClass =
  "flex min-h-11 items-center hover:text-white transition-colors duration-200";

export async function Footer() {
  const locale = await getLocale();
  const [navItems, site, t, tLang] = await Promise.all([
    getNavItems(locale),
    getSiteIdentity(locale),
    getTranslations("Navigation"),
    getTranslations("LanguageSwitcher"),
  ]);
  const socialLinks = [
    { key: "linkedin", url: site.linkedinUrl },
    { key: "facebook", url: site.facebookUrl },
  ] as const;

  return (
    <footer className="bg-ink text-on-dark">
      <div className="site-container flex flex-col gap-8 pt-10 pb-8 md:gap-10 md:pt-16">
        <div className="flex flex-wrap justify-between gap-x-10 gap-y-6">
          <div className="flex flex-col gap-2.5">
            <p className="font-serif text-xl text-white md:text-2xl">
              {site.name}
            </p>
            <p className="text-[15px]">{site.jobTitle}</p>
          </div>
          <nav
            aria-label={t("footer")}
            className="grid grid-cols-2 gap-x-12 text-[15px] text-on-dark-strong"
          >
            {navItems
              .filter(({ key }) => key !== "home")
              .map(({ href, key }) => (
                <Link key={key} href={href} className={linkClass}>
                  {t(key)}
                </Link>
              ))}
            {socialLinks.map(
              ({ key, url }) =>
                url && (
                  <a
                    key={key}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={linkClass}
                  >
                    {t(key)}
                  </a>
                ),
            )}
          </nav>
        </div>
        <div className="flex flex-col gap-x-6 gap-y-2 border-t border-line-dark pt-6 text-sm md:flex-row md:flex-wrap md:items-center md:justify-between">
          <span>
            © {new Date().getFullYear()} {site.name}
          </span>
          <div className="flex flex-wrap items-center gap-x-6">
            <Link href="/confidentialite" className={`${linkClass} underline`}>
              {t("privacy")}
            </Link>
            <Link href="/mentions-legales" className={`${linkClass} underline`}>
              {t("legalNotice")}
            </Link>
            <div className="py-2">
              <LanguageSwitcher
                tone="dark"
                label={tLang("label")}
                localeLabels={{ fr: tLang("fr"), en: tLang("en") }}
              />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
