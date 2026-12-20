import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

export function ContactCta({ title, text }: { title: string; text: string }) {
  const t = useTranslations("Navigation");

  return (
    <section className="site-container py-10 md:pb-24">
      <div className="flex flex-col justify-between gap-5 rounded-3xl bg-accent px-6 py-8 text-white md:flex-row md:items-center md:gap-8 md:rounded-4xl md:px-14 md:py-18">
        <div className="flex max-w-160 flex-col gap-3">
          <h2 className="font-serif text-[26px] leading-tight font-medium md:text-[40px]">
            {title}
          </h2>
          <p className="leading-[1.6] text-on-accent md:text-[17px]">{text}</p>
        </div>
        <Link
          href="/contact"
          className="inline-flex min-h-12 shrink-0 items-center justify-center rounded-full bg-white px-7 py-3 text-[15px] font-semibold text-ink outline-white transition-colors duration-200 hover:bg-badge"
        >
          {t("contactMe")} →
        </Link>
      </div>
    </section>
  );
}
