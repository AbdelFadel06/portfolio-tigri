import { useTranslations } from "next-intl";
import { Carousel } from "@/components/ui/carousel";
import { SectionHeading } from "@/components/ui/section-heading";
import { TestimonialCard } from "@/components/ui/testimonial-card";
import type { Testimonial } from "@/lib/sanity/types";

export function Testimonials({
  title,
  testimonials,
}: {
  title: string;
  testimonials: Testimonial[];
}) {
  const t = useTranslations("Home");
  const tPage = useTranslations("Testimonials");

  // Même présentation que la page Témoignages : le titre, puis la phrase d'introduction
  return (
    <section className="site-container flex flex-col gap-8 bg-tint py-12 md:gap-12 md:py-24">
      <SectionHeading centered title={title} intro={tPage("intro")} />
      <div data-reveal>
        <Carousel
          label={title}
          previousLabel={t("testimonials.previous")}
          nextLabel={t("testimonials.next")}
        >
          {testimonials.map((testimonial) => (
            <TestimonialCard key={testimonial._id} testimonial={testimonial} />
          ))}
        </Carousel>
      </div>
    </section>
  );
}
