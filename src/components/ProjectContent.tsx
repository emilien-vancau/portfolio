import Image from "next/image";
import type { ContentBlock, ProjectImage } from "@/lib/data";
import { withBase } from "@/lib/paths";

type Variant = "pro" | "astro";

const styles = {
  pro: {
    heading: "text-[#152451]",
    text: "text-[#364165]",
    muted: "text-[#4a5578]",
    accent: "text-[#2d3085]",
    border: "border-[#c9d2e0]",
    surface: "bg-white",
    quoteBar: "border-[#2d3085]",
    quoteText: "text-[#2d3085]",
    code: "bg-[#152451] text-[#e5ebeb]",
  },
  astro: {
    heading: "text-[#e5ebeb]",
    text: "text-[#c3cde8]",
    muted: "text-[#9fb0d6]",
    accent: "text-[#a7e0e7]",
    border: "border-[#26315f]",
    surface: "bg-[#101b3f]",
    quoteBar: "border-[#a7e0e7]",
    quoteText: "text-[#a7e0e7]",
    code: "bg-[#0a1230] text-[#c3cde8]",
  },
} as const;

const SIZES = "(min-width: 896px) 832px, calc(100vw - 48px)";

function Figure({
  image,
  variant,
  sizes = SIZES,
}: {
  image: ProjectImage;
  variant: Variant;
  sizes?: string;
}) {
  const s = styles[variant];
  return (
    <figure>
      <Image
        src={withBase(image.src)}
        alt={image.alt}
        width={image.width}
        height={image.height}
        sizes={sizes}
        className={`h-auto w-full rounded-2xl border ${s.border}`}
      />
      {image.caption && (
        <figcaption className={`meta-label mt-2 text-center ${s.muted}`}>
          {image.caption}
        </figcaption>
      )}
    </figure>
  );
}

function Block({ block, variant }: { block: ContentBlock; variant: Variant }) {
  const s = styles[variant];
  const isAstro = variant === "astro";
  const displayFont = isAstro ? { fontFamily: "var(--font-display-astro)" } : undefined;

  switch (block.type) {
    case "heading":
      return block.level === 3 ? (
        <h3 className={`pt-2 text-xl font-semibold ${s.heading}`} style={displayFont}>
          {block.text}
        </h3>
      ) : (
        <h2
          className={`pt-6 text-2xl font-semibold md:text-3xl ${s.heading} ${isAstro ? "italic" : ""}`}
          style={displayFont}
        >
          {block.text}
        </h2>
      );

    case "paragraph":
      return <p className={`text-lg leading-relaxed ${s.text}`}>{block.text}</p>;

    case "list": {
      const List = block.ordered ? "ol" : "ul";
      return (
        <List
          className={`space-y-2 pl-6 text-lg leading-relaxed ${s.text} ${
            block.ordered ? "list-decimal" : "list-disc"
          }`}
        >
          {block.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </List>
      );
    }

    case "quote":
      return (
        <figure className={`my-4 border-l-4 pl-6 ${s.quoteBar}`}>
          <blockquote
            className={`text-2xl italic leading-snug md:text-3xl ${s.quoteText}`}
            style={displayFont}
          >
            “{block.text}”
          </blockquote>
          {block.author && (
            <figcaption className={`meta-label mt-3 ${s.muted}`}>— {block.author}</figcaption>
          )}
        </figure>
      );

    case "image":
      return <Figure image={block.image} variant={variant} />;

    case "gallery": {
      const cols = block.images.length >= 3 ? "sm:grid-cols-3" : "sm:grid-cols-2";
      return (
        <div className={`grid items-start gap-4 ${cols}`}>
          {block.images.map((image) => (
            <Figure
              key={image.src}
              image={image}
              variant={variant}
              sizes="(min-width: 896px) 272px, (min-width: 640px) 33vw, 100vw"
            />
          ))}
        </div>
      );
    }

    case "callout":
      return (
        <aside className={`rounded-2xl border p-5 ${s.border} ${s.surface}`}>
          {block.title && <p className={`meta-label mb-2 ${s.accent}`}>{block.title}</p>}
          <p className={`leading-relaxed ${s.text}`}>{block.text}</p>
        </aside>
      );

    case "code":
      return (
        <figure>
          <pre className={`overflow-x-auto rounded-xl border p-4 font-mono text-sm ${s.border} ${s.code}`}>
            <code>{block.code}</code>
          </pre>
          {block.caption && (
            <figcaption className={`meta-label mt-2 ${s.muted}`}>{block.caption}</figcaption>
          )}
        </figure>
      );
  }
}

export default function ProjectContent({
  blocks,
  variant,
}: {
  blocks: ContentBlock[];
  variant: Variant;
}) {
  return (
    <div className="space-y-6">
      {blocks.map((block, i) => (
        <Block key={i} block={block} variant={variant} />
      ))}
    </div>
  );
}