import { getLocale, getTranslations } from "next-intl/server";
import { ButtonLink } from "@/components/ui/button-link";
import { Link } from "@/i18n/navigation";
import { getNavItems } from "@/lib/nav-items";
import { getSiteIdentity } from "@/lib/site-identity";
import { LanguageSwitcher } from "./language-switcher";

const linkClass =
  "flex min-h-11 items-center text-[15px] text-ink transition-colors duration-200 hover:text-accent md:min-h-10";
const columnTitle = "mb-2 text-sm font-semibold text-accent";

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
  const hasSocial = socialLinks.some(({ url }) => url);

  return (
    <footer className="site-container">
      <div className="flex flex-col gap-10 border-t border-line pt-12 pb-6 md:gap-12 md:pt-16">
        <div className="flex flex-wrap items-start justify-between gap-x-16 gap-y-10">
          <div className="flex max-w-90 flex-col items-start gap-4">
            <p className="display text-2xl">{site.name}</p>
            <p className="text-[15px] leading-relaxed text-muted">{site.jobTitle}</p>
            <ButtonLink href="/contact" className="mt-2">
              {t("contactMe")}
            </ButtonLink>
          </div>
          <div className="flex flex-wrap gap-x-20 gap-y-8">
            <nav aria-label={t("footer")}>
              <p className={columnTitle} aria-hidden="true">
                {t("menu")}
              </p>
              <ul>
                {navItems.map(({ href, key }) => (
                  <li key={key}>
                    <Link href={href} className={linkClass}>
                      {t(key)}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            {hasSocial && (
              <div>
                <p className={columnTitle}>{t("social")}</p>
                <ul>
                  {socialLinks.map(
                    ({ key, url }) =>
                      url && (
                        <li key={key}>
                          <a
                            href={url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={linkClass}
                          >
                            {t(key)}
                          </a>
                        </li>
                      ),
                  )}
                </ul>
              </div>
            )}
          </div>
        </div>
        <div className="flex flex-col gap-x-6 gap-y-2 border-t border-line pt-6 text-sm text-muted md:flex-row md:flex-wrap md:items-center md:justify-between">
          <span>
            © {new Date().getFullYear()} {site.name}
          </span>
          <div className="flex flex-wrap items-center gap-x-6">
            <Link
              href="/confidentialite"
              className="flex min-h-11 items-center underline transition-colors duration-200 hover:text-accent"
            >
              {t("privacy")}
            </Link>
            <Link
              href="/mentions-legales"
              className="flex min-h-11 items-center underline transition-colors duration-200 hover:text-accent"
            >
              {t("legalNotice")}
            </Link>
            <div className="py-2">
              <LanguageSwitcher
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
