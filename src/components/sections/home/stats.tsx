import { useTranslations } from "next-intl";
import { CountUp } from "@/components/ui/count-up";
import type { StatItem } from "@/lib/sanity/types";

export function Stats({ items }: { items: StatItem[] }) {
  const t = useTranslations("Home");

  return (
    <section aria-label={t("stats.label")} className="site-container py-4 md:py-8">
      <dl data-reveal="stagger" className="grid grid-cols-2 border-y border-line md:auto-cols-fr md:grid-flow-col md:grid-cols-none">
        {items.map(({ _key, value, suffix, label }) => (
          <div
            key={_key}
            className="flex flex-col-reverse justify-end gap-2 bg-white px-1 py-7 md:px-6 md:py-10 md:not-first:border-l md:not-first:border-line"
          >
            <dt className="text-xs font-semibold tracking-[.1em] text-muted uppercase md:text-[13px]">
              {label}
            </dt>
            <dd className="display text-[56px] text-accent md:text-[80px]">
              <CountUp value={value} />
              {suffix}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
