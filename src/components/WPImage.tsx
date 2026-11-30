import { preload } from "react-dom";

export interface WPImageData {
  sourceUrl: string;
  srcSet?: string | null;
}

interface WPImageProps {
  image: WPImageData;
  alt: string;
  sizes: string;
  /** Fill the nearest positioned ancestor (like next/image's `fill`). */
  fill?: boolean;
  width?: number;
  height?: number;
  /** Preload the image and fetch it at high priority. */
  priority?: boolean;
  loading?: "eager" | "lazy";
  className?: string;
  style?: React.CSSProperties;
}

/**
 * Renders a WordPress image using the resized copies WordPress already generates,
 * instead of next/image, so it uses no Vercel image transformations.
 */
export default function WPImage({
  image,
  alt,
  sizes,
  fill = false,
  width,
  height,
  priority = false,
  loading = priority ? "eager" : "lazy",
  className = "",
  style,
}: WPImageProps) {
  const srcSet = image.srcSet || undefined;

  if (priority) {
    preload(image.sourceUrl, {
      as: "image",
      imageSrcSet: srcSet,
      imageSizes: srcSet ? sizes : undefined,
      fetchPriority: "high",
    });
  }

  return (
    // `loading` and `sizes` come before `src`/`srcSet` so browsers apply them first.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      loading={loading}
      fetchPriority={priority ? "high" : undefined}
      decoding="async"
      sizes={srcSet ? sizes : undefined}
      srcSet={srcSet}
      src={image.sourceUrl}
      alt={alt}
      width={fill ? undefined : width}
      height={fill ? undefined : height}
      className={`${fill ? "absolute inset-0 h-full w-full" : ""} ${className}`}
      // Hide alt text while loading, as next/image does.
      style={{ color: "transparent", ...style }}
    />
  );
}
