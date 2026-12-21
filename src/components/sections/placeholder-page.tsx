import { useTranslations } from "next-intl";
import { pageTitleClass } from "@/components/ui/page-header";
import { TitleText } from "@/components/ui/title-text";

/** Page provisoire, remplacée rubrique par rubrique aux étapes suivantes. */
export function PlaceholderPage({ title }: { title: string }) {
  const t = useTranslations("Placeholder");
  return (
    <section className="site-container flex flex-col gap-6 pt-10 pb-14 md:pt-20 md:pb-24">
      <h1 className={pageTitleClass}>
        <TitleText>{title}</TitleText>
      </h1>
      <p className="text-[17px] leading-relaxed text-muted">{t("message")}</p>
    </section>
  );
}
