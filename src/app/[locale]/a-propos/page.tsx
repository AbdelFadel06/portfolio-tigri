import { Download } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";
import { PlaceholderPage } from "@/components/sections/placeholder-page";
import { BreadcrumbJsonLd } from "@/components/seo/json-ld";
import { RichText } from "@/components/ui/rich-text";
import { buildMetadata } from "@/lib/metadata";
import { getAboutPage } from "@/lib/sanity/queries";

export async function generateMetadata() {
  const [page, t] = await Promise.all([
    getAboutPage(await getLocale()),
    getTranslations("Navigation"),
  ]);
  // Tant que la page n'est pas remplie, elle reste hors des moteurs de recherche
  return buildMetadata({
    href: "/a-propos",
    title: t("about"),
    seo: page?.seo,
    noindex: !page,
  });
}

const sectionTitle = "font-serif text-3xl leading-tight font-medium md:text-[42px]";

export default async function AboutPage() {
  const [page, t, tNav] = await Promise.all([
    getAboutPage(await getLocale()),
    getTranslations("About"),
    getTranslations("Navigation"),
  ]);
  if (!page) return <PlaceholderPage title={tNav("about")} />;

  const { presentation, cvUrl, timeline, skills, education } = page;

  return (
    <>
      <BreadcrumbJsonLd items={[{ name: tNav("about"), href: "/a-propos" }]} />
      <section className="bg-linear-to-b from-tint to-white">
        <div className="site-container flex flex-col gap-8 py-10 md:py-24">
          <h1 className="font-serif text-[42px] leading-tight font-medium md:text-6xl">
            {tNav("about")}
          </h1>
          {presentation && <RichText value={presentation} />}
          {cvUrl && (
            <a
              href={`${cvUrl}?dl=`}
              className="inline-flex min-h-11 items-center justify-center gap-2 self-start rounded-full bg-ink px-6 py-3 text-[15px] font-semibold text-white transition-colors duration-200 hover:bg-accent-dark"
            >
              <Download size={18} aria-hidden="true" />
              {t("downloadCv")}
            </a>
          )}
        </div>
      </section>

      {!!timeline?.length && (
        <section className="site-container flex flex-col gap-8 py-10 md:gap-12 md:py-24">
          <h2 className={sectionTitle}>{t("timeline")}</h2>
          <ol className="flex flex-col border-l border-line-strong">
            {timeline.map((item) => (
              <li
                key={item._key}
                className="relative grid gap-x-10 gap-y-2 pb-10 pl-7 last:pb-0 md:grid-cols-[180px_1fr] md:pl-10"
              >
                <span
                  aria-hidden="true"
                  className="absolute top-1.5 -left-[6.5px] size-3 rounded-full bg-accent ring-4 ring-white"
                />
                <p className="text-sm font-semibold text-accent md:pt-0.5">
                  {item.period}
                </p>
                <div className="flex max-w-160 flex-col gap-1.5">
                  <h3 className="text-lg font-semibold">{item.title}</h3>
                  {item.organization && (
                    <p className="text-[15px] text-subtle">{item.organization}</p>
                  )}
                  {item.description && (
                    <p className="text-[15px] leading-[1.65] whitespace-pre-line text-muted">
                      {item.description}
                    </p>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </section>
      )}

      {!!skills?.length && (
        <section className="bg-tint-soft">
          <div className="site-container flex flex-col gap-8 py-10 md:py-22">
            <h2 className={sectionTitle}>{t("skills")}</h2>
            <ul className="flex flex-wrap gap-3">
              {skills.map(({ _key, name }) => (
                <li
                  key={_key}
                  className="rounded-full border border-line bg-white px-5 py-2.5 text-[15px] font-medium"
                >
                  {name}
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {!!education?.length && (
        <section className="site-container flex flex-col gap-8 py-10 md:py-24">
          <h2 className={sectionTitle}>{t("education")}</h2>
          <ul className="flex flex-col">
            {education.map(({ _key, year, title, school }) => (
              <li
                key={_key}
                className="grid gap-x-10 gap-y-1 border-b border-line py-5 md:grid-cols-[180px_1fr]"
              >
                <p className="text-sm font-semibold text-accent md:pt-0.5">{year}</p>
                <div>
                  <h3 className="text-[17px] font-semibold">{title}</h3>
                  {school && <p className="text-[15px] text-subtle">{school}</p>}
                </div>
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}
