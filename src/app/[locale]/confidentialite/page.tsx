import { useTranslations } from "next-intl";
import { getTranslations } from "next-intl/server";
import { PlaceholderPage } from "@/components/sections/placeholder-page";
import { buildMetadata } from "@/lib/metadata";

export async function generateMetadata() {
  const t = await getTranslations("Navigation");
  return buildMetadata({
    href: "/confidentialite",
    title: t("privacy"),
    // Page provisoire : hors des moteurs de recherche jusqu'à sa rédaction
    noindex: true,
  });
}

export default function PrivacyPage() {
  const t = useTranslations("Navigation");
  return <PlaceholderPage title={t("privacy")} />;
}
