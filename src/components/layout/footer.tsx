import { getLocale, getTranslations } from "next-intl/server";
import { ButtonLink } from "@/components/ui/button-link";
import { TitleText } from "@/components/ui/title-text";
import { Link } from "@/i18n/navigation";
import { getNavItems } from "@/lib/nav-items";
import { getSiteIdentity } from "@/lib/site-identity";
import { LanguageSwitcher } from "./language-switcher";

const linkClass =
  "display flex min-h-11 items-center text-xl text-white transition-colors duration-200 hover:text-on-accent md:text-2xl";
const columnTitle = "mb-2 text-xs font-semibold tracking-[.12em] text-on-dark uppercase";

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
    <footer className="site-container pb-5 md:pb-(--frame-pad)">
      <div className="flex flex-col gap-10 bg-ink px-5 pt-10 pb-6 text-on-dark md:gap-14 md:px-12 md:pt-16">
        <div className="flex flex-wrap items-start justify-between gap-x-16 gap-y-10">
          <div className="flex max-w-90 flex-col items-start gap-5">
            <p className="text-[15px] leading-relaxed">{site.jobTitle}</p>
            <ButtonLink href="/contact" variant="light">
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
        {/* Grand nom en bas du site, comme une signature */}
        <div className="@container" aria-hidden="true">
          <p className="display text-[13cqi] leading-[0.8] whitespace-nowrap text-white">
            <TitleText dotClassName="text-accent-bright">{site.name}</TitleText>
          </p>
        </div>
        <div className="flex flex-col gap-x-6 gap-y-2 border-t border-line-dark pt-6 text-sm md:flex-row md:flex-wrap md:items-center md:justify-between">
          <span>
            © {new Date().getFullYear()} {site.name}
          </span>
          <div className="flex flex-wrap items-center gap-x-6">
            <Link
              href="/confidentialite"
              className="flex min-h-11 items-center underline transition-colors duration-200 hover:text-white"
            >
              {t("privacy")}
            </Link>
            <Link
              href="/mentions-legales"
              className="flex min-h-11 items-center underline transition-colors duration-200 hover:text-white"
            >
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
