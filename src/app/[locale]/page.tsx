import { useTranslations } from "next-intl";
import { ButtonLink } from "@/components/ui/button-link";
import { buildMetadata } from "@/lib/metadata";

export function generateMetadata() {
  return buildMetadata({ href: "/" });
}

// Version provisoire : le hero complet et les autres sections arrivent à l'étape 3
export default function HomePage() {
  const t = useTranslations("Home");
  const tSite = useTranslations("Site");
  const tNav = useTranslations("Navigation");

  return (
    <section className="bg-linear-to-b from-tint to-white">
      <div className="site-container flex flex-col gap-5 py-10 md:py-24">
        <p className="eyebrow">{t("welcome")}</p>
        <h1 className="font-serif text-[42px] leading-[1.04] font-medium tracking-[-.02em] md:text-[68px]">
          {tSite("name")}
        </h1>
        <p className="text-[17px] font-medium text-ink-soft md:text-[22px]">
          {tSite("jobTitle")}
        </p>
        <div className="flex flex-col gap-3 pt-2 sm:flex-row">
          <ButtonLink href="/contact">{tNav("contactMe")}</ButtonLink>
          <ButtonLink href="/actualites" variant="outline">
            {t("seeNews")} →
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
