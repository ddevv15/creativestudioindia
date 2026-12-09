"use client";

import Image, { type ImageProps } from "next/image";
import type { SanityImageSource } from "@sanity/image-url";
import { urlFor } from "@/lib/sanity/image";

/**
 * Widest image ever requested. next/image asks for up to 3840px for a
 * full-bleed frame on a 2x screen. Measured on Sanity's CDN, a full-bleed photo
 * is ~410 KB at 1920px against ~970 KB at 2560px; the difference in a
 * photograph is hard to see, the difference in load time is not.
 */
const MAX_WIDTH = 1920;

/** Sanity's tiny base64 preview, when the GROQ projected one onto the image. */
function lqipOf(source: SanityImageSource): string | undefined {
  if (typeof source !== "object" || source === null || !("lqip" in source)) return undefined;
  return typeof source.lqip === "string" ? source.lqip : undefined;
}

type SanityImageProps = Omit<ImageProps, "src" | "loader"> & {
  source: SanityImageSource;
  /** width / height. Set it to hard-crop on the CDN; leave it out for stretched frames. */
  ratio?: number;
};

/**
 * next/image fed straight from Sanity's CDN: every srcset width is a Sanity
 * URL, so images skip a second pass through the Vercel optimiser (same reason
 * as ProjectCard). A client component because a loader is a function, and
 * Server Components can't hand functions to next/image.
 */
export default function SanityImage({ source, ratio, alt, ...props }: SanityImageProps) {
  const loader: ImageProps["loader"] = ({ width, quality }) => {
    const capped = Math.min(width, MAX_WIDTH);
    let image = urlFor(source).width(capped).auto("format").quality(quality ?? 75);
    if (ratio) image = image.height(Math.round(capped / ratio)).fit("crop");
    return image.url();
  };

  // The blurred preview fills the frame at once, so a slow photo never shows
  // as an empty box. Callers can still pass their own placeholder.
  const lqip = lqipOf(source);
  const blur = lqip && !props.placeholder ? { placeholder: "blur" as const, blurDataURL: lqip } : {};

  return <Image {...blur} {...props} alt={alt} loader={loader} src={urlFor(source).width(1200).url()} />;
}
