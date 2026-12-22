import { createImageUrlBuilder, type SanityImageSource } from "@sanity/image-url";
import { client } from "./client";

const builder = createImageUrlBuilder(client);

export const urlFor = (source: SanityImageSource) =>
  builder.image(source).auto("format");

/**
 * Image d'aperçu des liens partagés (WhatsApp, LinkedIn, Facebook) : JPEG
 * 1200 × 630, car WhatsApp affiche mal le WebP. Un portrait (plus haut que
 * large) est montré en entier, centré sur le fond vert clair du site, qui
 * remplace aussi la transparence ; une image en largeur est recadrée.
 */
export function shareImageUrl(source: SanityImageSource) {
  const { width, height } = getImageSize(source);
  const image = builder
    .image(source)
    .width(1200)
    .height(630)
    .format("jpg")
    .quality(82)
    .bg("F2F6F4");
  // ignoreImageParams : sans cela, le recadrage automatique couperait le portrait
  return (
    height > width ? image.ignoreImageParams().fit("fill") : image.fit("crop")
  ).url();
}

type Crop = { top: number; bottom: number; left: number; right: number };

/**
 * Dimensions réelles de l'image, recadrage du Studio compris. Elles sont lues
 * dans la référence de l'asset : image-<id>-<largeur>x<hauteur>-<format>.
 */
export function getImageSize(image: SanityImageSource) {
  const { asset, crop } = image as { asset?: { _ref?: string }; crop?: Crop };
  const match = asset?._ref?.match(/-(\d+)x(\d+)-/);
  if (!match) return { width: 1200, height: 750 };
  const [width, height] = [Number(match[1]), Number(match[2])];
  return {
    width: Math.round(width * (1 - (crop?.left ?? 0) - (crop?.right ?? 0))),
    height: Math.round(height * (1 - (crop?.top ?? 0) - (crop?.bottom ?? 0))),
  };
}
