/**
 * Loader de next/image pour le CDN Sanity. Si l'URL fixe une hauteur (image
 * recadrée), elle suit la largeur demandée pour garder les proportions.
 */
export default function sanityImageLoader({
  src,
  width,
  quality,
}: {
  src: string;
  width: number;
  quality?: number;
}) {
  if (!src.startsWith("https://cdn.sanity.io/")) return src;

  const url = new URL(src);
  const baseWidth = Number(url.searchParams.get("w"));
  const baseHeight = Number(url.searchParams.get("h"));
  if (baseWidth && baseHeight) {
    url.searchParams.set("h", String(Math.round((width * baseHeight) / baseWidth)));
  }
  url.searchParams.set("w", String(width));
  url.searchParams.set("q", String(quality ?? 75));
  return url.href;
}
