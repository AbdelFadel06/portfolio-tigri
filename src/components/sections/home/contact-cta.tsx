import { useTranslations } from "next-intl";
import { ButtonLink } from "@/components/ui/button-link";
import { TitleText } from "@/components/ui/title-text";

export function ContactCta({ title, text }: { title: string; text: string }) {
  const t = useTranslations("Navigation");
  const tHome = useTranslations("Home");

  return (
    <section className="site-container py-10 md:py-24">
      <div data-reveal className="flex flex-col items-center gap-6 bg-accent-dark px-6 py-12 text-center text-white md:gap-8 md:px-14 md:py-24">
        <p className="eyebrow text-accent-bright">{tHome("contact.eyebrow")}</p>
        <h2 className="display max-w-240 text-[36px] leading-[1.12] text-balance md:text-[52px] lg:text-[60px]">
          <TitleText dotClassName="text-accent-bright">{title}</TitleText>
        </h2>
        <p className="max-w-160 leading-[1.6] text-on-accent md:text-lg">{text}</p>
        <ButtonLink href="/contact" variant="light">
          {t("contactMe")}
        </ButtonLink>
      </div>
    </section>
  );
}
