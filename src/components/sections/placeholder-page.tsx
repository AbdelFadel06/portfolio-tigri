import { useTranslations } from "next-intl";

/** Page provisoire, remplacée rubrique par rubrique aux étapes suivantes. */
export function PlaceholderPage({ title }: { title: string }) {
  const t = useTranslations("Placeholder");
  return (
    <section className="site-container flex flex-col gap-5 py-10 md:py-24">
      <h1 className="font-serif text-[42px] leading-tight font-medium md:text-6xl">
        {title}
      </h1>
      <p className="text-[17px] leading-relaxed text-muted">{t("message")}</p>
    </section>
  );
}
