import { useFormatter, useTranslations } from "next-intl";
import type { StatItem } from "@/lib/sanity/types";

export function Stats({ items }: { items: StatItem[] }) {
  const t = useTranslations("Home");
  const format = useFormatter();

  return (
    <section aria-label={t("stats.label")} className="bg-ink text-white">
      <dl className="site-container grid grid-cols-2 gap-6 py-8 md:auto-cols-fr md:grid-flow-col md:grid-cols-none md:py-14">
        {items.map(({ _key, value, suffix, label }) => (
          <div key={_key} className="flex flex-col-reverse justify-end gap-1.5">
            <dt className="text-sm text-on-dark md:text-[15px]">{label}</dt>
            <dd className="font-serif text-4xl font-medium md:text-5xl">
              {format.number(value)}
              {suffix}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
