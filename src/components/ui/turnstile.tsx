"use client";

import { useLocale } from "next-intl";
import { useEffect, useRef } from "react";

type TurnstileApi = {
  render: (element: HTMLElement, options: Record<string, unknown>) => string;
  remove: (id: string) => void;
};

declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

const SCRIPT_URL =
  "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
let scriptPromise: Promise<TurnstileApi> | null = null;

function loadTurnstile() {
  scriptPromise ??= new Promise<TurnstileApi>((resolve, reject) => {
    const script = document.createElement("script");
    script.src = SCRIPT_URL;
    script.async = true;
    script.onload = () =>
      window.turnstile ? resolve(window.turnstile) : reject(new Error("Turnstile"));
    script.onerror = () => {
      // Permet un nouvel essai si la connexion a coupé
      scriptPromise = null;
      script.remove();
      reject(new Error("Turnstile"));
    };
    document.head.append(script);
  });
  return scriptPromise;
}

/**
 * Contrôle anti-robot de Cloudflare. Il ajoute lui-même au formulaire le champ
 * caché « cf-turnstile-response ».
 *
 * Sa place est réservée avant le chargement : sinon le bouton d'envoi se décale
 * pendant le clic, et le clic est perdu.
 */
export function Turnstile({ siteKey, active }: { siteKey: string; active: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const locale = useLocale();

  useEffect(() => {
    if (!active) return;
    let widgetId: string | undefined;
    let cancelled = false;

    loadTurnstile()
      .then((turnstile) => {
        if (cancelled || !ref.current) return;
        widgetId = turnstile.render(ref.current, {
          sitekey: siteKey,
          language: locale,
          theme: "light",
          size: "flexible",
        });
      })
      // Sans le contrôle, l'envoi est refusé par le serveur avec un message clair
      .catch(() => {});

    return () => {
      cancelled = true;
      if (widgetId) window.turnstile?.remove(widgetId);
    };
  }, [siteKey, locale, active]);

  return <div ref={ref} className="min-h-[65px]" />;
}
