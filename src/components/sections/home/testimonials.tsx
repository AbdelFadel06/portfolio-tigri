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

  return (
    <section className="site-container flex flex-col gap-6 py-10 md:gap-10 md:py-24">
      <SectionHeading centered eyebrow={t("testimonials.eyebrow")} title={title} />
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
