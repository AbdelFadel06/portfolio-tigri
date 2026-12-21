import {
  ChartColumn,
  ClipboardList,
  FileText,
  GraduationCap,
  Target,
  Users,
  type LucideIcon,
} from "lucide-react";
import { useFormatter, useTranslations } from "next-intl";
import { Carousel } from "@/components/ui/carousel";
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

function ExpertiseCard({ item, index }: { item: ExpertiseItem; index: number }) {
  const format = useFormatter();
  const Icon = icons[item.icon ?? ""] ?? ClipboardList;

  return (
    <div className="card flex h-full flex-col gap-8 border border-line bg-white p-6 md:gap-12 md:p-8">
      <div className="flex items-start justify-between gap-4">
        <Icon strokeWidth={1.6} aria-hidden="true" className="size-9 text-accent" />
        <span aria-hidden="true" className="outline-number text-[64px] md:text-[80px]">
          {format.number(index + 1, { minimumIntegerDigits: 2 })}
        </span>
      </div>
      <div className="flex flex-col gap-3">
        <h3 className="display text-[26px] md:text-[30px]">{item.title}</h3>
        {item.description && (
          <p className="text-[15px] leading-[1.65] text-muted">{item.description}</p>
        )}
      </div>
    </div>
  );
}

export function Expertise({ title, items }: { title: string; items: ExpertiseItem[] }) {
  const t = useTranslations("Home");

  return (
    <section className="site-container flex flex-col gap-8 py-14 md:gap-12 md:pt-32 md:pb-24">
      <SectionHeading eyebrow={t("expertise.eyebrow")} title={title} />
      {/* Mobile : carrousel automatique. Le CSS masque l'une des deux versions, lecteurs d'écran compris */}
      <div data-reveal className="md:hidden">
        <Carousel
          label={title}
          previousLabel={t("expertise.previous")}
          nextLabel={t("expertise.next")}
          autoplay={2000}
          slideClassName="basis-full"
        >
          {items.map((item, index) => (
            <ExpertiseCard key={item._key} item={item} index={index} />
          ))}
        </Carousel>
      </div>
      <ul
        data-reveal="stagger"
        className={`hidden gap-6 md:grid md:grid-cols-2 ${items.length === 4 ? "xl:grid-cols-4" : "lg:grid-cols-3"}`}
      >
        {items.map((item, index) => (
          <li key={item._key}>
            <ExpertiseCard item={item} index={index} />
          </li>
        ))}
      </ul>
    </section>
  );
}
