import { getLocale, getTranslations } from "next-intl/server";
import { Expertise } from "@/components/sections/home/expertise";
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

  const { presentation, expertise, skills } = page;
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
          {presentation && <RichText value={presentation} />}
        </div>
      </section>

      {!!expertise?.length && (
        <Expertise
          title={t("expertise")}
          items={expertise}
          eyebrow={null}
          className="py-10 md:py-24"
        />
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
                  className="border border-line bg-white px-5 py-3 text-sm font-semibold"
                >
                  {name}
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </>
  );
}
