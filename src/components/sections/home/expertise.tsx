import {
  ChartColumn,
  ClipboardList,
  FileText,
  GraduationCap,
  Target,
  Users,
  type LucideIcon,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { SectionHeading } from "@/components/ui/section-heading";
import type { ExpertiseItem } from "@/lib/sanity/types";

// Clés définies dans studio/schemaTypes/singletons/home-page.ts
const icons: Record<string, LucideIcon> = {
  project: ClipboardList,
  chart: ChartColumn,
  people: Users,
  training: GraduationCap,
  target: Target,
  document: FileText,
};

export function Expertise({ title, items }: { title: string; items: ExpertiseItem[] }) {
  const t = useTranslations("Home");

  return (
    <section className="site-container flex flex-col gap-6 py-10 md:gap-10 md:py-24">
      <SectionHeading eyebrow={t("expertise.eyebrow")} title={title} />
      <ul
        className={`grid gap-4 md:gap-6 ${items.length === 4 ? "md:grid-cols-2 lg:grid-cols-4" : "md:grid-cols-3"}`}
      >
        {items.map((item) => {
          const Icon = icons[item.icon ?? ""] ?? ClipboardList;
          return (
            <li
              key={item._key}
              className="card flex items-start gap-4 rounded-[18px] border border-line p-5.5 md:flex-col md:rounded-[20px] md:p-8"
            >
              <Icon
                strokeWidth={1.6}
                aria-hidden="true"
                className="size-8 shrink-0 text-accent md:size-10"
              />
              <div className="flex flex-col gap-1.5 md:gap-4">
                <h3 className="text-[17px] font-semibold md:text-xl">{item.title}</h3>
                {item.description && (
                  <p className="text-sm leading-[1.65] text-muted md:text-[15px]">
                    {item.description}
                  </p>
                )}
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
