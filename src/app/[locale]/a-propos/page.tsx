import { Download } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";
import { PlaceholderPage } from "@/components/sections/placeholder-page";
import { BreadcrumbJsonLd } from "@/components/seo/json-ld";
import { pageTitleClass } from "@/components/ui/page-header";
import { RichText } from "@/components/ui/rich-text";
import { SanityImage } from "@/components/ui/sanity-image";
import { sectionTitleClass } from "@/components/ui/section-heading";
import { TitleText } from "@/components/ui/title-text";
import { buildMetadata } from "@/lib/metadata";
import { getAboutPage, getSiteSettings } from "@/lib/sanity/queries";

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

export default async function AboutPage() {
  const locale = await getLocale();
  const [page, settings, t, tNav] = await Promise.all([
    getAboutPage(locale),
    getSiteSettings(locale),
    getTranslations("About"),
    getTranslations("Navigation"),
  ]);
  if (!page) return <PlaceholderPage title={tNav("about")} />;

  const { presentation, cvUrl, timeline, skills, education } = page;
  const photo = settings?.photo;

  return (
    <>
      <BreadcrumbJsonLd items={[{ name: tNav("about"), href: "/a-propos" }]} />
      <section>
        <div className="site-container grid gap-8 pt-10 pb-10 md:pt-20 md:pb-24 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] lg:gap-x-20">
          <h1 className={pageTitleClass}>
            <TitleText>{tNav("about")}</TitleText>
          </h1>
          {photo && (
            <div className="relative self-start overflow-hidden bg-tint max-lg:max-w-sm lg:col-start-2 lg:row-span-2 lg:row-start-1">
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-3/4 bg-[radial-gradient(closest-side,--theme(--color-portrait),transparent)]"
              />
              <SanityImage
                image={photo}
                alt={photo.alt ?? settings?.name ?? ""}
                width={720}
                height={790}
                sizes="(min-width: 1024px) 416px, 384px"
                preload
                className="relative h-auto w-full"
              />
              <span
                aria-hidden="true"
                className="absolute bottom-0 left-0 h-1.5 w-1/3 bg-accent"
              />
            </div>
          )}
          <div className="flex flex-col gap-8">
            {presentation && <RichText value={presentation} />}
            {cvUrl && (
              <a
                href={`${cvUrl}?dl=`}
                className="inline-flex min-h-12 items-center justify-center gap-2 self-start rounded-full bg-accent px-6 py-3 text-sm font-semibold tracking-[.06em] text-white uppercase transition-colors duration-200 hover:bg-accent-dark"
              >
                <Download size={18} aria-hidden="true" />
                {t("downloadCv")}
              </a>
            )}
          </div>
        </div>
      </section>

      {!!timeline?.length && (
        <section className="site-container flex flex-col gap-8 py-10 md:gap-12 md:py-24">
          <h2 className={sectionTitleClass}>
            <TitleText>{t("timeline")}</TitleText>
          </h2>
          <ol
            data-reveal="stagger"
            className="flex flex-col border-l border-line-strong"
          >
            {timeline.map((item) => (
              <li
                key={item._key}
                className="relative grid gap-x-10 gap-y-2 pb-10 pl-7 last:pb-0 md:grid-cols-[180px_1fr] md:pl-10"
              >
                <span
                  aria-hidden="true"
                  className="absolute top-1.5 -left-[6.5px] size-3 bg-accent ring-4 ring-white"
                />
                <p className="text-sm font-semibold text-accent md:pt-0.5">
                  {item.period}
                </p>
                <div className="flex max-w-160 flex-col gap-1.5">
                  <h3 className="display text-[26px] leading-[1.2] md:text-[30px]">
                    {item.title}
                  </h3>
                  {item.organization && (
                    <p className="text-[15px] text-subtle">
                      {item.organization}
                    </p>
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
        <section>
          <div className="site-container flex flex-col gap-8 py-10 md:py-24">
            <h2 className={sectionTitleClass}>
              <TitleText>{t("skills")}</TitleText>
            </h2>
            <ul data-reveal="stagger" className="flex flex-wrap gap-3">
              {skills.map(({ _key, name }) => (
                <li
                  key={_key}
                  className="border border-line bg-white px-5 py-3 text-sm font-semibold tracking-[.06em] uppercase"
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
          <h2 className={sectionTitleClass}>
            <TitleText>{t("education")}</TitleText>
          </h2>
          <ul data-reveal="stagger" className="flex flex-col">
            {education.map(({ _key, year, title, school }) => (
              <li
                key={_key}
                className="grid gap-x-10 gap-y-1 border-b border-line py-5 md:grid-cols-[180px_1fr]"
              >
                <p className="text-sm font-semibold text-accent md:pt-0.5">
                  {year}
                </p>
                <div>
                  <h3 className="display text-[24px] leading-[1.2] md:text-[26px]">
                    {title}
                  </h3>
                  {school && (
                    <p className="text-[15px] text-subtle">{school}</p>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}
