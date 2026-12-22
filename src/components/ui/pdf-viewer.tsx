"use client";

import { ExternalLink, LoaderCircle } from "lucide-react";
import type { PDFDocumentProxy } from "pdfjs-dist";
import { useEffect, useRef, useState } from "react";

type Labels = {
  /** Nom accessible de la visionneuse */
  label: string;
  loading: string;
  error: string;
  open: string;
  pages: string;
};

type Props = {
  url: string;
  labels: Labels;
};

type State =
  | { status: "loading" }
  | { status: "ready"; pdf: PDFDocumentProxy }
  | { status: "error" };

/**
 * Affiche un PDF directement dans la page, sur tous les appareils, avec
 * PDF.js. La bibliothèque n'est chargée que sur les pages qui en ont besoin,
 * et chaque page du document n'est dessinée qu'à l'approche de l'écran.
 */
export function PdfViewer({ url, labels }: Props) {
  const [state, setState] = useState<State>({ status: "loading" });

  useEffect(() => {
    let cancelled = false;
    // La tâche de chargement ferme le document, le réseau et le worker
    let loading: { destroy: () => Promise<void> } | undefined;

    (async () => {
      try {
        // Version « legacy » : compatible avec les téléphones et navigateurs anciens
        const pdfjs = await import("pdfjs-dist/legacy/build/pdf.mjs");
        pdfjs.GlobalWorkerOptions.workerSrc = new URL(
          "pdfjs-dist/legacy/build/pdf.worker.min.mjs",
          import.meta.url,
        ).toString();
        if (cancelled) return;
        const task = pdfjs.getDocument({ url });
        loading = task;
        const pdf = await task.promise;
        if (cancelled) return;
        setState({ status: "ready", pdf });
      } catch (error) {
        console.error("PDF could not be displayed", error);
        if (!cancelled) setState({ status: "error" });
      }
    })();

    return () => {
      cancelled = true;
      void loading?.destroy();
    };
  }, [url]);

  const openLink = (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-accent underline underline-offset-4 hover:text-accent-dark"
    >
      {labels.open}
      <ExternalLink size={15} aria-hidden="true" />
    </a>
  );

  return (
    <section aria-label={labels.label} className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1">
        <p className="text-sm text-subtle" aria-live="polite">
          {state.status === "ready" &&
            labels.pages.replace("{count}", String(state.pdf.numPages))}
        </p>
        {openLink}
      </div>
      <div className="flex flex-col gap-3 bg-tint p-2 sm:gap-4 sm:p-4">
        {state.status === "loading" && (
          <p className="flex min-h-80 items-center justify-center gap-2 text-sm text-muted">
            <LoaderCircle size={18} aria-hidden="true" className="animate-spin" />
            {labels.loading}
          </p>
        )}
        {state.status === "error" && (
          <div className="flex min-h-60 flex-col items-center justify-center gap-2 text-center text-sm text-muted">
            <p>{labels.error}</p>
            {openLink}
          </div>
        )}
        {state.status === "ready" &&
          Array.from({ length: state.pdf.numPages }, (_, index) => (
            <PdfPage key={index} pdf={state.pdf} pageNumber={index + 1} />
          ))}
      </div>
    </section>
  );
}

/** Une page : dessinée à la largeur de la visionneuse, quand elle approche de l'écran. */
function PdfPage({ pdf, pageNumber }: { pdf: PDFDocumentProxy; pageNumber: number }) {
  const holder = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  // Format A4 en attendant les vraies dimensions : la page ne « saute » pas
  const [ratio, setRatio] = useState(1.414);

  useEffect(() => {
    const element = holder.current;
    const target = canvas.current;
    if (!element || !target) return;
    let cancelled = false;
    let task: { cancel: () => void; promise: Promise<void> } | undefined;
    let drawnWidth = 0;

    const draw = async () => {
      const width = element.clientWidth;
      if (!width || Math.abs(width - drawnWidth) < 2) return;
      drawnWidth = width;
      const page = await pdf.getPage(pageNumber);
      if (cancelled) return;
      const base = page.getViewport({ scale: 1 });
      setRatio(base.height / base.width);
      // Netteté sur les écrans haute densité, plafonnée pour ménager la mémoire
      const density = Math.min(window.devicePixelRatio || 1, 2);
      const viewport = page.getViewport({ scale: (width / base.width) * density });
      task?.cancel();
      target.width = Math.floor(viewport.width);
      target.height = Math.floor(viewport.height);
      task = page.render({ canvas: target, viewport });
      try {
        await task.promise;
      } catch {
        // Rendu annulé par un nouveau dessin : rien à faire
      }
    };

    // Dessin à l'approche de l'écran, puis à chaque changement de largeur
    let visible = false;
    const intersection = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting && !visible) {
          visible = true;
          void draw();
        }
      },
      { rootMargin: "800px 0px" },
    );
    const resize = new ResizeObserver(() => {
      if (visible) void draw();
    });
    intersection.observe(element);
    resize.observe(element);

    return () => {
      cancelled = true;
      task?.cancel();
      intersection.disconnect();
      resize.disconnect();
    };
  }, [pdf, pageNumber]);

  return (
    <div
      ref={holder}
      className="relative w-full bg-white shadow-[0_2px_10px_rgb(20_35_46/0.08)]"
      style={{ aspectRatio: `1 / ${ratio}` }}
    >
      <canvas ref={canvas} aria-hidden="true" className="absolute inset-0 size-full" />
    </div>
  );
}
