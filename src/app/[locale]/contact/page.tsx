import { ArrowUpRight } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";
import { ContactForm } from "@/components/sections/contact/contact-form";
import { BreadcrumbJsonLd } from "@/components/seo/json-ld";
import { PageHeader } from "@/components/ui/page-header";
import { Link } from "@/i18n/navigation";
import { buildMetadata } from "@/lib/metadata";
import { getSiteIdentity } from "@/lib/site-identity";
import { submitContact } from "./actions";

export async function generateMetadata() {
  const [t, tNav] = await Promise.all([
    getTranslations("Contact"),
    getTranslations("Navigation"),
  ]);
  return buildMetadata({
    href: "/contact",
    title: tNav("contact"),
    description: t("intro"),
  });
}

export default async function ContactPage() {
  const locale = await getLocale();
  const [site, t, tNav, tForms] = await Promise.all([
    getSiteIdentity(locale),
    getTranslations("Contact"),
    getTranslations("Navigation"),
    getTranslations("Forms"),
  ]);

  return (
    <>
      <BreadcrumbJsonLd items={[{ name: tNav("contact"), href: "/contact" }]} />
      <PageHeader title={tNav("contact")} intro={t("intro")} />
      <section className="bg-tint-soft">
        <div className="site-container grid gap-8 py-10 md:py-22 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <div className="flex flex-col items-start gap-4">
            <h2 className="font-serif text-3xl leading-[1.15] font-medium md:text-[42px]">
              {t("form.title")}
            </h2>
            <p className="text-[17px] leading-relaxed text-muted">{t("form.intro")}</p>
            {site.linkedinUrl && (
              <a
                href={site.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-1.5 text-[15px] font-semibold text-accent transition-colors duration-200 hover:text-accent-dark"
              >
                {t("linkedin")}
                <ArrowUpRight size={18} aria-hidden="true" />
              </a>
            )}
          </div>
          <ContactForm
            action={submitContact.bind(null, locale)}
            labels={{
              lastName: t("form.lastName"),
              firstName: t("form.firstName"),
              email: t("form.email"),
              subject: t("form.subject"),
              message: t("form.message"),
              submit: t("form.submit"),
              pending: tForms("pending"),
              successTitle: t("form.successTitle"),
            }}
            privacyNotice={t.rich("form.privacy", {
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
