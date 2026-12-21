import { getLocale, getTranslations } from "next-intl/server";
import { TestimonialForm } from "@/components/sections/testimonials/testimonial-form";
import { BreadcrumbJsonLd } from "@/components/seo/json-ld";
import { PageHeader } from "@/components/ui/page-header";
import { sectionTitleClass } from "@/components/ui/section-heading";
import { TitleText } from "@/components/ui/title-text";
import { TestimonialCard } from "@/components/ui/testimonial-card";
import { Link } from "@/i18n/navigation";
import { buildMetadata } from "@/lib/metadata";
import { getTestimonials } from "@/lib/sanity/queries";
import { submitTestimonial } from "./actions";

export async function generateMetadata() {
  const [t, tNav] = await Promise.all([
    getTranslations("Testimonials"),
    getTranslations("Navigation"),
  ]);
  return buildMetadata({
    href: "/temoignages",
    title: tNav("testimonials"),
    description: t("intro"),
  });
}

export default async function TestimonialsPage() {
  const locale = await getLocale();
  const [testimonials, t, tNav, tForms] = await Promise.all([
    getTestimonials(locale),
    getTranslations("Testimonials"),
    getTranslations("Navigation"),
    getTranslations("Forms"),
  ]);

  return (
    <>
      <BreadcrumbJsonLd items={[{ name: tNav("testimonials"), href: "/temoignages" }]} />
      <PageHeader title={tNav("testimonials")} intro={t("intro")} />
      <section className="site-container pb-12 md:pb-24">
        {testimonials.length > 0 ? (
          <ul data-reveal="stagger" className="grid gap-5 md:grid-cols-2 md:gap-7">
            {testimonials.map((testimonial) => (
              <li key={testimonial._id}>
                <TestimonialCard testimonial={testimonial} />
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-[17px] text-muted">{t("empty")}</p>
        )}
      </section>
      <section id="formulaire" className="site-container scroll-mt-24 pb-12 md:pb-24">
        <div className="grid gap-8 border-t border-line bg-white pt-10 md:pt-16 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <div className="flex flex-col gap-4">
            <h2 className={sectionTitleClass}>
              <TitleText>{t("form.title")}</TitleText>
            </h2>
            <p className="text-[17px] leading-relaxed text-muted">{t("form.intro")}</p>
          </div>
          <TestimonialForm
            action={submitTestimonial.bind(null, locale)}
            labels={{
              name: t("form.name"),
              role: t("form.role"),
              organization: t("form.organization"),
              quote: t("form.quote"),
              quoteHint: t("form.quoteHint"),
              submit: t("form.submit"),
              pending: tForms("pending"),
              successTitle: t("form.successTitle"),
            }}
            consentLabel={t.rich("form.consent", {
              link: (chunks) => (
                <Link
                  href="/confidentialite"
                  className="text-accent underline underline-offset-4"
                >
                  {chunks}
                </Link>
              ),
            })}
          />
        </div>
      </section>
    </>
  );
}
