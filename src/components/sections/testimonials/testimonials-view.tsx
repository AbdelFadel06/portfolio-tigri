import { notFound } from "next/navigation";
import { getLocale, getTranslations } from "next-intl/server";
import { submitTestimonial } from "@/app/[locale]/temoignages/actions";
import { TestimonialForm } from "@/components/sections/testimonials/testimonial-form";
import { BreadcrumbJsonLd } from "@/components/seo/json-ld";
import { PageHeader } from "@/components/ui/page-header";
import { Pagination } from "@/components/ui/pagination";
import { sectionTitleClass } from "@/components/ui/section-heading";
import { TitleText } from "@/components/ui/title-text";
import { TestimonialCard } from "@/components/ui/testimonial-card";
import { Link, type Href } from "@/i18n/navigation";
import { buildMetadata } from "@/lib/metadata";
import { getTestimonials, parsePage, TESTIMONIALS_PER_PAGE } from "@/lib/sanity/queries";

type Params = {
  /** Segment d'URL ; absent sur la première page */
  page?: string;
};

const getListHref = (page: number): Href =>
  page === 1
    ? "/temoignages"
    : { pathname: "/temoignages/page/[page]", params: { page: String(page) } };

/** Témoignages de la page demandée ; 404 si l'adresse est invalide. */
async function loadList({ page: pageParam }: Params) {
  const page = parsePage(pageParam);
  if (page === null) notFound();
  const all = await getTestimonials(await getLocale());
  const testimonials = all.slice(
    (page - 1) * TESTIMONIALS_PER_PAGE,
    page * TESTIMONIALS_PER_PAGE,
  );
  if (page > 1 && testimonials.length === 0) notFound();
  return { page, testimonials, pageCount: Math.ceil(all.length / TESTIMONIALS_PER_PAGE) };
}

export async function getTestimonialsMetadata(params: Params) {
  const [{ page }, t, tNav, tPages] = await Promise.all([
    loadList(params),
    getTranslations("Testimonials"),
    getTranslations("Navigation"),
    getTranslations("Pagination"),
  ]);
  const title = tNav("testimonials");
  return buildMetadata({
    href: getListHref(page),
    title: page > 1 ? tPages("pageTitle", { title, page }) : title,
    description: t("intro"),
  });
}

/** Liste paginée des témoignages, suivie du formulaire pour en proposer un. */
export async function TestimonialsView(params: Params) {
  const locale = await getLocale();
  const [{ page, pageCount, testimonials }, t, tNav, tForms] = await Promise.all([
    loadList(params),
    getTranslations("Testimonials"),
    getTranslations("Navigation"),
    getTranslations("Forms"),
  ]);

  return (
    <>
      <BreadcrumbJsonLd items={[{ name: tNav("testimonials"), href: "/temoignages" }]} />
      <PageHeader title={tNav("testimonials")} intro={t("intro")} />
      <section className="site-container flex flex-col gap-10 pb-12 md:gap-14 md:pb-24">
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
        <Pagination page={page} pageCount={pageCount} getHref={getListHref} />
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
