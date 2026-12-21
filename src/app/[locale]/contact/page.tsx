import { ArrowUpRight } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";
import { ContactForm } from "@/components/sections/contact/contact-form";
import { BreadcrumbJsonLd } from "@/components/seo/json-ld";
import { PageHeader } from "@/components/ui/page-header";
import { sectionTitleClass } from "@/components/ui/section-heading";
import { TitleText } from "@/components/ui/title-text";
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
      <section className="site-container pb-12 md:pb-24">
        <div className="grid gap-8 border-t border-line bg-white pt-10 md:pt-16 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <div className="flex flex-col items-start gap-4">
            <h2 className={sectionTitleClass}>
              <TitleText>{t("form.title")}</TitleText>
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
