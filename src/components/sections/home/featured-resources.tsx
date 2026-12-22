import { useTranslations } from "next-intl";
import { ButtonLink } from "@/components/ui/button-link";
import { FileRow } from "@/components/ui/file-row";
import { SectionHeading } from "@/components/ui/section-heading";
import type { ResourceCard } from "@/lib/sanity/types";

export function FeaturedResources({
  title,
  resources,
}: {
  title: string;
  resources: ResourceCard[];
}) {
  const t = useTranslations("Home");
  const tResources = useTranslations("Resources");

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
          <FileRow
            key={resource._id}
            title={resource.title}
            type={tResources(`types.${resource.resourceType}`)}
            file={resource.file}
            downloadable={resource.downloadable}
            href={{ pathname: "/ressources/[slug]", params: { slug: resource.slug } }}
          />
        ))}
      </div>
    </section>
  );
}
