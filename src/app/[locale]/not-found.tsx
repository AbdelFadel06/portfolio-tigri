import { useTranslations } from "next-intl";
import { ButtonLink } from "@/components/ui/button-link";
import { pageTitleClass } from "@/components/ui/page-header";
import { TitleText } from "@/components/ui/title-text";

export default function NotFound() {
  const t = useTranslations("NotFound");
  return (
    <section className="site-container flex flex-col items-start gap-6 pt-10 pb-14 md:pt-20 md:pb-24">
      <p className="eyebrow">{t("eyebrow")}</p>
      <h1 className={pageTitleClass}>
        <TitleText>{t("title")}</TitleText>
      </h1>
      <p className="text-[17px] leading-relaxed text-muted">{t("message")}</p>
      <ButtonLink href="/">{t("backHome")}</ButtonLink>
    </section>
  );
}
