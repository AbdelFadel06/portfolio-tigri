import { getLocale, getTranslations } from "next-intl/server";
import { ContactCta } from "@/components/sections/home/contact-cta";
import { Expertise } from "@/components/sections/home/expertise";
import { FeaturedResources } from "@/components/sections/home/featured-resources";
import { Hero } from "@/components/sections/home/hero";
import { LatestNews } from "@/components/sections/home/latest-news";
import { Partners } from "@/components/sections/home/partners";
import { Stats } from "@/components/sections/home/stats";
import { Testimonials } from "@/components/sections/home/testimonials";
import { JsonLd } from "@/components/seo/json-ld";
import { buildMetadata } from "@/lib/metadata";
import { getHomeData } from "@/lib/sanity/queries";
import { getSiteIdentity } from "@/lib/site-identity";
import { personData } from "@/lib/structured-data";

export async function generateMetadata() {
  const { page } = await getHomeData(await getLocale());
  return buildMetadata({ href: "/", seo: page?.seo });
}

/** Une section s'affiche sauf si elle est désactivée dans le Studio. */
const isOn = (section: { enabled?: boolean } | null | undefined) =>
  section?.enabled !== false;

export default async function HomePage() {
  const locale = await getLocale();
  const [{ page, posts, resources, testimonials }, site, t] = await Promise.all([
    getHomeData(locale),
    getSiteIdentity(locale),
    getTranslations("Home"),
  ]);
  const expertise = page?.expertise?.items ?? [];
  const stats = page?.stats?.items ?? [];
  const partners = page?.partners?.items ?? [];

  return (
    <>
      <JsonLd data={personData(site, locale)} />
      {isOn(page?.hero) ? (
        <Hero
          welcome={page?.hero?.welcome || t("welcome")}
          name={site.name}
          jobTitle={site.jobTitle}
          intro={page?.hero?.intro}
          photo={site.photo}
          photoStyle={page?.hero?.photoStyle}
          bottomCorners={page?.hero?.bottomCorners}
        />
      ) : (
        <h1 className="sr-only">{site.name}</h1>
      )}
      {isOn(page?.expertise) && expertise.length > 0 && (
        <Expertise
          title={page?.expertise?.title || t("expertise.title")}
          items={expertise}
        />
      )}
      {/* Chiffres et partenaires : masqués tant qu'ils ne sont pas activés */}
      {page?.stats?.enabled && stats.length > 0 && <Stats items={stats} />}
      {isOn(page?.news) && posts.length > 0 && (
        <LatestNews title={page?.news?.title || t("news.title")} posts={posts} />
      )}
      {isOn(page?.resources) && resources.length > 0 && (
        <FeaturedResources
          title={page?.resources?.title || t("resources.title")}
          resources={resources}
        />
      )}
      {isOn(page?.testimonials) && testimonials.length > 0 && (
        <Testimonials
          title={page?.testimonials?.title || t("testimonials.title")}
          testimonials={testimonials}
        />
      )}
      {page?.partners?.enabled && partners.length > 0 && (
        <Partners
          title={page.partners.title || t("partners.title")}
          items={partners}
        />
      )}
      {isOn(page?.contact) && (
        <ContactCta
          title={page?.contact?.title || t("contact.title")}
          text={page?.contact?.text || t("contact.text")}
        />
      )}
    </>
  );
}
