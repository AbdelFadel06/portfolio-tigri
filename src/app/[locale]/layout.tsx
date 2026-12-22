import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getLocale, getTranslations } from "next-intl/server";
import { Gelasio, Inter } from "next/font/google";
import { ViewTransition, type ReactNode } from "react";
import { preconnect } from "react-dom";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { RevealObserver } from "@/components/layout/reveal-observer";
import { routing } from "@/i18n/routing";
import { siteUrl } from "@/lib/metadata";
import { getSiteIdentity } from "@/lib/site-identity";
import "../globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
// Gelasio : mêmes proportions que Georgia, pour des titres sobres et élégants
const gelasio = Gelasio({ subsets: ["latin"], weight: ["500", "600"], variable: "--font-gelasio" });

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata(): Promise<Metadata> {
  const { name } = await getSiteIdentity(await getLocale());
  return {
    metadataBase: new URL(siteUrl),
    title: { default: name, template: `%s | ${name}` },
  };
}

export default async function LocaleLayout({
  children,
}: {
  children: ReactNode;
}) {
  const locale = await getLocale();
  const t = await getTranslations("Navigation");
  // Les images viennent du CDN de Sanity : la connexion s'ouvre dès le début
  preconnect("https://cdn.sanity.io");

  return (
    <html lang={locale} className={`${inter.variable} ${gelasio.variable}`}>
      <body>
        {/* Les composants client reçoivent leurs textes en props : rien à envoyer ici */}
        <NextIntlClientProvider messages={null}>
          <a
            href="#content"
            className="sr-only z-20 rounded-full bg-ink px-5 py-3 font-semibold text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
          >
            {t("skipToContent")}
          </a>
          <div className="frame flex min-h-dvh flex-col">
            <Header />
            <main id="content" tabIndex={-1} className="flex-1 outline-none">
              <ViewTransition>{children}</ViewTransition>
            </main>
            <Footer />
          </div>
          <RevealObserver />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
