"use client";

import useEmblaCarousel from "embla-carousel-react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Children, useCallback, useSyncExternalStore, type ReactNode } from "react";

type Props = {
  label: string;
  previousLabel: string;
  nextLabel: string;
  children: ReactNode;
};

const buttonClass =
  "flex size-11 items-center justify-center rounded-full border border-line-strong transition-colors duration-200 enabled:hover:border-accent disabled:opacity-40";

/** Une carte par vue sur mobile, deux à partir de 768 px. */
export function Carousel({ label, previousLabel, nextLabel, children }: Props) {
  const [viewportRef, embla] = useEmblaCarousel({ align: "start", duration: 25 });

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
    <div role="group" aria-roledescription="carousel" aria-label={label}>
      {/* Sans JavaScript, la liste reste accessible par défilement horizontal */}
      <div ref={viewportRef} className={embla ? "overflow-hidden" : "overflow-x-auto"}>
        <ul className="-ml-5 flex touch-pan-y md:-ml-7">
          {Children.map(children, (child) => (
            <li className="min-w-0 shrink-0 grow-0 basis-full pl-5 md:basis-1/2 md:pl-7">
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
            disabled={selected === 0}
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
            disabled={selected === count - 1}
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
