import { hasLocale, type Locale } from "next-intl";
import { getRequestConfig } from "next-intl/server";
import { notFound } from "next/navigation";
import * as rootParams from "next/root-params";
import en from "../../messages/en.json";
import fr from "../../messages/fr.json";
import { routing } from "./routing";

// L'intersection impose les mêmes clés dans les deux fichiers (erreur de typecheck sinon)
const messages: Record<Locale, typeof fr & typeof en> = { fr, en };

export default getRequestConfig(async ({ locale }) => {
  const resolved = locale ?? (await rootParams.locale());
  if (!hasLocale(routing.locales, resolved)) notFound();

  return {
    locale: resolved,
    messages: messages[resolved],
    timeZone: "Europe/Paris",
  };
});
