/* eslint-disable @next/next/no-img-element */
import type { ComponentPropsWithoutRef, CSSProperties } from "react";
import MultiImageComparison, { type ComparisonImage } from "@/components/MultiImageComparison";
import { withBase } from "@/lib/paths";

type ImgProps = {
  src: string;
  alt?: string;
  width?: number | string;
  height?: number | string;
};

function Img({ src, alt = "", width, height }: ImgProps) {
  return (
    <img
      src={withBase(src)}
      alt={alt}
      width={width}
      height={height}
      loading="lazy"
      decoding="async"
    />
  );
}

/** Markdown image: ![alt](/imgs/a.jpg "Caption"). Uses <span> elements to remain valid inside a <p>. */
export function MdxImage({ src, alt, title, width, height }: ComponentPropsWithoutRef<"img">) {
  if (typeof src !== "string") return null;
  return (
    <span className="md-figure">
      <Img src={src} alt={alt} width={width} height={height} />
      {title && <span className="md-caption">{title}</span>}
    </span>
  );
}

type FigureProps = ImgProps & { caption?: string };

export function Figure({ caption, ...img }: FigureProps) {
  return (
    <figure className="md-figure">
      <Img {...img} />
      {caption && <figcaption className="md-caption">{caption}</figcaption>}
    </figure>
  );
}

export function Gallery({ images, cols = 3 }: { images: FigureProps[]; cols?: 2 | 3 | 4 }) {
  return (
    <div className="md-gallery" style={{ "--cols": cols } as CSSProperties}>
      {images.map((image) => (
        <Figure key={image.src} {...image} />
      ))}
    </div>
  );
}

export function Compare({
  images,
  caption,
  aspectRatio = "4 / 3",
}: {
  images: ComparisonImage[];
  caption?: string;
  aspectRatio?: string;
}) {
  return (
    <figure className="md-figure">
      <div className="md-compare">
        <MultiImageComparison images={images} aspectRatio={aspectRatio} />
      </div>
      {caption && <figcaption className="md-caption">{caption}</figcaption>}
    </figure>
  );
}

export function Video({
  src,
  poster,
  caption,
  ambient = false,
}: {
  src: string;
  poster?: string;
  caption?: string;
  /** true = autoplay, muted, looping, without controls (GIF-like). */
  ambient?: boolean;
}) {
  return (
    <figure className="md-figure">
      <video
        src={withBase(src)}
        poster={poster ? withBase(poster) : undefined}
        controls={!ambient}
        autoPlay={ambient}
        loop={ambient}
        muted={ambient}
        playsInline
        preload="metadata"
      />
      {caption && <figcaption className="md-caption">{caption}</figcaption>}
    </figure>
  );
}

export function YouTube({
  id,
  title = "YouTube video",
  caption,
}: {
  id: string;
  title?: string;
  caption?: string;
}) {
  return (
    <figure className="md-figure">
      <div className="md-embed">
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}`}
          title={title}
          loading="lazy"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
        />
      </div>
      {caption && <figcaption className="md-caption">{caption}</figcaption>}
    </figure>
  );
}