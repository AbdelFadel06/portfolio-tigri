import { useTranslations } from "next-intl";
import { ResourceRow } from "@/components/ui/resource-row";
import { SectionHeading } from "@/components/ui/section-heading";
import { TextLink } from "@/components/ui/text-link";
import type { ResourceCard } from "@/lib/sanity/types";

export function FeaturedResources({
  title,
  resources,
}: {
  title: string;
  resources: ResourceCard[];
}) {
  const t = useTranslations("Home");

  return (
    <section className="bg-tint-soft">
      <div className="site-container flex flex-col gap-6 py-10 md:gap-8 md:py-22">
        <SectionHeading
          eyebrow={t("resources.eyebrow")}
          title={title}
          action={<TextLink href="/ressources">{t("resources.all")} →</TextLink>}
        />
        <div className="flex flex-col gap-3.5">
          {resources.map((resource) => (
            <ResourceRow key={resource._id} resource={resource} />
          ))}
        </div>
      </div>
    </section>
  );
}
