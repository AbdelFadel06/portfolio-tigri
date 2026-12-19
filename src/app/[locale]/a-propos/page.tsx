import { useTranslations } from "next-intl";
import { getTranslations } from "next-intl/server";
import { PlaceholderPage } from "@/components/sections/placeholder-page";
import { buildMetadata } from "@/lib/metadata";

export async function generateMetadata() {
  const t = await getTranslations("Navigation");
  return buildMetadata({ href: "/a-propos", title: t("about") });
}

export default function AboutPage() {
  const t = useTranslations("Navigation");
  return <PlaceholderPage title={t("about")} />;
}
