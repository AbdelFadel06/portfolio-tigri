import type { SanityImageSource } from "@sanity/image-url";
import Image from "next/image";
import { urlFor } from "@/lib/sanity/image";

type Props = {
  image: SanityImageSource;
  alt: string;
  /** Dimensions de référence : elles fixent les proportions du recadrage */
  width: number;
  height: number;
  sizes: string;
  className?: string;
  /** Image principale de la page, visible sans défiler */
  preload?: boolean;
};

export function SanityImage({ image, width, height, alt, preload, ...props }: Props) {
  return (
    <Image
      {...props}
      src={urlFor(image).width(width).height(height).fit("crop").url()}
      alt={alt}
      width={width}
      height={height}
      preload={preload}
      fetchPriority={preload ? "high" : undefined}
    />
  );
}
