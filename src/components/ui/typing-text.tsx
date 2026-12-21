"use client";

import { useEffect, useState } from "react";

type Props = {
  texts: string[];
  className?: string;
};

const TYPE_MS = 75;
const DELETE_MS = 35;
const HOLD_MS = 1800;
const GAP_MS = 400;

/**
 * Écrit les textes lettre par lettre, les efface puis passe au suivant.
 * Le serveur affiche le premier texte en entier : rien n'est caché sans
 * JavaScript, et rien ne bouge si le visiteur demande moins d'animations.
 * Purement décoratif : les lecteurs d'écran ont déjà le titre ailleurs.
 */
export function TypingText({ texts, className }: Props) {
  const [index, setIndex] = useState(0);
  const [length, setLength] = useState(texts[0]?.length ?? 0);
  const [deleting, setDeleting] = useState(false);
  const [animated, setAnimated] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // On garde le texte déjà affiché un moment, puis la boucle démarre
    const start = window.setTimeout(() => {
      setAnimated(true);
      setDeleting(true);
    }, HOLD_MS);
    return () => window.clearTimeout(start);
  }, []);

  useEffect(() => {
    if (!animated) return;
    const text = texts[index] ?? "";
    let delay: number;
    let step: () => void;

    if (!deleting && length < text.length) {
      delay = TYPE_MS;
      step = () => setLength(length + 1);
    } else if (!deleting) {
      delay = HOLD_MS;
      step = () => setDeleting(true);
    } else if (length > 0) {
      delay = DELETE_MS;
      step = () => setLength(length - 1);
    } else {
      delay = GAP_MS;
      step = () => {
        setDeleting(false);
        setIndex((index + 1) % texts.length);
      };
    }
    const timer = window.setTimeout(step, delay);
    return () => window.clearTimeout(timer);
  }, [animated, deleting, index, length, texts]);

  const text = texts[index] ?? "";

  return (
    <span aria-hidden="true" className={className}>
      {text.slice(0, length)}
      <span className="typing-caret" />
    </span>
  );
}
