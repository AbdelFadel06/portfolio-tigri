import { useLocale, useTranslations } from "next-intl";
import { ButtonLink } from "@/components/ui/button-link";
import { Link } from "@/i18n/navigation";
import { navItems } from "@/lib/nav-items";
import { HeaderShell } from "./header-shell";
import { LanguageSwitcher, LanguageToggle } from "./language-switcher";
import { MainNav } from "./main-nav";
import { MobileMenu } from "./mobile-menu";

export function Header() {
  const t = useTranslations("Navigation");
  const tSite = useTranslations("Site");
  const tLang = useTranslations("LanguageSwitcher");
  const locale = useLocale();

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
          className="flex min-h-11 items-center font-serif text-xl font-semibold whitespace-nowrap text-ink nav:text-[22px]"
        >
          {tSite("name")}
        </Link>
        <MainNav label={t("main")} links={links} />
        <div className="hidden items-center gap-4 nav:flex">
          {switcher}
          <ButtonLink href="/contact" variant="accent">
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
            siteName={tSite("name")}
            labels={{
              menu: t("menu"),
              open: t("openMenu"),
              close: t("closeMenu"),
              nav: t("main"),
            }}
            footer={switcher}
          />
        </div>
      </div>
    </HeaderShell>
  );
}
