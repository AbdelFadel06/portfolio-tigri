import { useTranslations } from "next-intl";
import { getTranslations } from "next-intl/server";
import { PlaceholderPage } from "@/components/sections/placeholder-page";
import { buildMetadata } from "@/lib/metadata";

export async function generateMetadata() {
  const t = await getTranslations("Navigation");
  return buildMetadata({ href: "/temoignages", title: t("testimonials") });
}

export default function TestimonialsPage() {
  const t = useTranslations("Navigation");
  return <PlaceholderPage title={t("testimonials")} />;
}
