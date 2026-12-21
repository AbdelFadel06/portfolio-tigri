"use client";

import { useEffect, useState } from "react";

type Props = {
  texts: string[];
  className?: string;
};

const TYPE_MS = 130;
const DELETE_MS = 60;
const HOLD_MS = 2600;
const GAP_MS = 600;
/** Laisse la bande du médaillon se dérouler avant la première lettre */
const START_MS = 700;

/**
 * Écrit les textes lettre par lettre, les efface puis passe au suivant.
 * Sans JavaScript, le premier texte s'affiche en entier (<noscript>) ; si le
 * visiteur demande moins d'animations, il s'affiche d'un coup, sans boucle.
 * Purement décoratif : les lecteurs d'écran ont déjà le titre ailleurs.
 */
export function TypingText({ texts, className }: Props) {
  const [index, setIndex] = useState(0);
  const [length, setLength] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const [animated, setAnimated] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const start = window.setTimeout(
      () => (reduced ? setLength(texts[0]?.length ?? 0) : setAnimated(true)),
      reduced ? 0 : START_MS,
    );
    return () => window.clearTimeout(start);
  }, [texts]);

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
      <noscript>{texts[0]}</noscript>
      <span className="typing-caret" />
    </span>
  );
}
