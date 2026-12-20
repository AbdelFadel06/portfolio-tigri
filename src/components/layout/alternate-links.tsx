"use client";

import type { Locale } from "next-intl";
import { useEffect, useSyncExternalStore } from "react";
import type { Href } from "@/i18n/navigation";

type Alternates = Partial<Record<Locale, Href>>;

// L'en-tête est rendu par le layout, qui ne connaît pas l'article affiché :
// la page dépose ici ses adresses, et le sélecteur de langue les lit.
let current: Alternates | null = null;
const listeners = new Set<() => void>();

function update(value: Alternates | null) {
  current = value;
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export const useAlternates = () =>
  useSyncExternalStore(
    subscribe,
    () => current,
    () => null,
  );

/** À placer dans une page dont l'adresse change selon la langue. */
export function AlternateLinks({ alternates }: { alternates: Alternates }) {
  // Comparé par contenu : l'objet est recréé à chaque rendu du serveur
  const key = JSON.stringify(alternates);

  useEffect(() => {
    update(JSON.parse(key) as Alternates);
    return () => update(null);
  }, [key]);

  return null;
}
