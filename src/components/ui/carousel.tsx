"use client";

import useEmblaCarousel from "embla-carousel-react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import {
  Children,
  useCallback,
  useEffect,
  useRef,
  useSyncExternalStore,
  type ReactNode,
} from "react";

type Props = {
  label: string;
  previousLabel: string;
  nextLabel: string;
  children: ReactNode;
  /**
   * Défilement automatique toutes les N millisecondes, en boucle. Il s'arrête
   * pendant que la personne survole, touche ou parcourt le carrousel au clavier,
   * et n'existe pas avec « mouvement réduit ».
   */
  autoplay?: number;
  /** Largeur d'une carte ; par défaut une par vue, deux à partir de 768 px */
  slideClassName?: string;
};

const buttonClass =
  "flex size-12 items-center justify-center rounded-full bg-accent text-white transition-colors duration-200 enabled:hover:bg-accent-dark disabled:opacity-30";

export function Carousel({
  label,
  previousLabel,
  nextLabel,
  children,
  autoplay,
  slideClassName = "basis-full md:basis-1/2",
}: Props) {
  const loop = !!autoplay;
  const [viewportRef, embla] = useEmblaCarousel({ align: "start", duration: 25, loop });
  const groupRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const group = groupRef.current;
    if (
      !embla ||
      !group ||
      !autoplay ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    let paused = false;
    let lastInteraction = 0;
    const pause = () => {
      paused = true;
    };
    const resume = () => {
      paused = false;
      lastInteraction = Date.now();
    };
    const interacted = () => {
      lastInteraction = Date.now();
    };
    const events: [string, () => void][] = [
      ["pointerenter", pause],
      ["pointerleave", resume],
      ["focusin", pause],
      ["focusout", resume],
    ];
    events.forEach(([name, handler]) => group.addEventListener(name, handler));
    embla.on("pointerDown", interacted);

    const timer = window.setInterval(() => {
      // Pas de saut juste après un geste de la personne
      if (paused || Date.now() - lastInteraction < autoplay) return;
      if (document.visibilityState === "visible") embla.scrollNext();
    }, autoplay);

    return () => {
      window.clearInterval(timer);
      events.forEach(([name, handler]) => group.removeEventListener(name, handler));
      embla.off("pointerDown", interacted);
    };
  }, [embla, autoplay]);

  const subscribe = useCallback(
    (onChange: () => void) => {
      embla?.on("select", onChange).on("reInit", onChange);
      return () => {
        embla?.off("select", onChange).off("reInit", onChange);
      };
    },
    [embla],
  );
  const selected = useSyncExternalStore(
    subscribe,
    () => embla?.selectedScrollSnap() ?? 0,
    () => 0,
  );
  const count = useSyncExternalStore(
    subscribe,
    () => embla?.scrollSnapList().length ?? 0,
    () => 0,
  );

  const move = (index: number) =>
    embla?.scrollTo(
      index,
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    );

  return (
    <div ref={groupRef} role="group" aria-roledescription="carousel" aria-label={label}>
      {/* Sans JavaScript, la liste reste accessible par défilement horizontal */}
      <div ref={viewportRef} className={embla ? "overflow-hidden" : "overflow-x-auto"}>
        <ul className="-ml-5 flex touch-pan-y md:-ml-7">
          {Children.map(children, (child) => (
            <li className={`min-w-0 shrink-0 grow-0 pl-5 md:pl-7 ${slideClassName}`}>
              {child}
            </li>
          ))}
        </ul>
      </div>
      {count > 1 && (
        <div className="mt-8 flex items-center justify-center gap-5">
          <button
            type="button"
            aria-label={previousLabel}
            disabled={!loop && selected === 0}
            onClick={() => move(selected - 1)}
            className={buttonClass}
          >
            <ArrowLeft size={18} aria-hidden="true" />
          </button>
          <div className="flex gap-2" aria-hidden="true">
            {Array.from({ length: count }, (_, index) => (
              <span
                key={index}
                className={`h-2 rounded-full transition-all duration-300 ${index === selected ? "w-6 bg-accent" : "w-2 bg-line-strong"}`}
              />
            ))}
          </div>
          <button
            type="button"
            aria-label={nextLabel}
            disabled={!loop && selected === count - 1}
            onClick={() => move(selected + 1)}
            className={buttonClass}
          >
            <ArrowRight size={18} aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}
