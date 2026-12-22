import { useTranslations } from "next-intl";
import { ButtonLink } from "@/components/ui/button-link";
import { ResourceCard } from "@/components/ui/resource-card";
import { SectionHeading } from "@/components/ui/section-heading";
import type { ResourceCard as Resource } from "@/lib/sanity/types";

export function FeaturedResources({
  title,
  resources,
}: {
  title: string;
  resources: Resource[];
}) {
  const t = useTranslations("Home");

  return (
    <section className="site-container flex flex-col gap-8 py-10 md:gap-12 md:py-24">
      <SectionHeading
        eyebrow={t("resources.eyebrow")}
        title={title}
        action={
          <ButtonLink href="/ressources" variant="outline">
            {t("resources.all")}
          </ButtonLink>
        }
      />
      <div data-reveal="stagger" className="grid gap-4 md:gap-6 lg:grid-cols-2">
        {resources.map((resource) => (
          <ResourceCard key={resource._id} resource={resource} />
        ))}
      </div>
    </section>
  );
}
