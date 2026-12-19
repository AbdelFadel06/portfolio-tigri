import { useTranslations } from "next-intl";
import { ButtonLink } from "@/components/ui/button-link";

export default function NotFound() {
  const t = useTranslations("NotFound");
  return (
    <section className="site-container flex flex-col items-start gap-5 py-10 md:py-24">
      <p className="eyebrow">{t("eyebrow")}</p>
      <h1 className="font-serif text-[42px] leading-tight font-medium md:text-6xl">
        {t("title")}
      </h1>
      <p className="text-[17px] leading-relaxed text-muted">{t("message")}</p>
      <ButtonLink href="/">{t("backHome")}</ButtonLink>
    </section>
  );
}
