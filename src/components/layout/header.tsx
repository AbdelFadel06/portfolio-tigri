import { getLocale, getTranslations } from "next-intl/server";
import { ButtonLink } from "@/components/ui/button-link";
import { TitleText } from "@/components/ui/title-text";
import { Link } from "@/i18n/navigation";
import { getNavItems } from "@/lib/nav-items";
import { getSiteIdentity } from "@/lib/site-identity";
import { HeaderShell } from "./header-shell";
import { LanguageSwitcher, LanguageToggle } from "./language-switcher";
import { MainNav } from "./main-nav";
import { MobileMenu } from "./mobile-menu";

export async function Header() {
  const locale = await getLocale();
  const [navItems, site, t, tLang] = await Promise.all([
    getNavItems(locale),
    getSiteIdentity(locale),
    getTranslations("Navigation"),
    getTranslations("LanguageSwitcher"),
  ]);

  const links = navItems.map(({ href, key }) => ({ href, label: t(key) }));
  const switcher = (
    <LanguageSwitcher
      label={tLang("label")}
      localeLabels={{ fr: tLang("fr"), en: tLang("en") }}
    />
  );

  return (
    <HeaderShell>
      <div className="site-container flex h-full items-center justify-between gap-6">
        <Link
          href="/"
          className="display flex min-h-11 items-center text-2xl whitespace-nowrap text-ink nav:text-[26px]"
        >
          <TitleText>{site.name}</TitleText>
        </Link>
        <MainNav label={t("main")} links={links} />
        <div className="hidden items-center gap-4 nav:flex">
          {switcher}
          <ButtonLink href="/contact" className="whitespace-nowrap">
            {t("contactMe")}
          </ButtonLink>
        </div>
        <div className="flex items-center gap-2 nav:hidden">
          <LanguageToggle
            label={tLang("switchTo", {
              current: locale.toUpperCase(),
              target: locale === "fr" ? "en" : "fr",
            })}
          />
          <MobileMenu
            links={links}
            siteName={site.name}
            labels={{
              menu: t("menu"),
              open: t("openMenu"),
              close: t("closeMenu"),
              nav: t("main"),
            }}
            footer={
              <div className="flex items-center justify-between gap-4">
                {switcher}
                {site.linkedinUrl && (
                  <a
                    href={site.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center font-semibold text-accent"
                  >
                    {t("linkedin")}
                  </a>
                )}
              </div>
            }
          />
        </div>
      </div>
    </HeaderShell>
  );
}
