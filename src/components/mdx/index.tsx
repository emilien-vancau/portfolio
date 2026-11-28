import Link from "next/link";
import type { ComponentPropsWithoutRef } from "react";
import CodeBlock from "./CodeBlock";
import { Callout, PullQuote, Stats } from "./Blocks";
import { Compare, Figure, Gallery, MdxImage, Video, YouTube } from "./Media";

/** Links: internal links use next/link (with the base path), external links open in a new tab. */
function Anchor({ href = "", children, ...props }: ComponentPropsWithoutRef<"a">) {
  if (href.startsWith("/") && !href.startsWith("//")) {
    return (
      <Link href={href} {...props}>
        {children}
      </Link>
    );
  }
  if (/^(https?:)?\/\//.test(href)) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" {...props}>
        {children}
      </a>
    );
  }
  // Anchors (#), mailto:, tel:…
  return (
    <a href={href} {...props}>
      {children}
    </a>
  );
}

function Table(props: ComponentPropsWithoutRef<"table">) {
  return (
    <div className="md-table">
      <table {...props} />
    </div>
  );
}

export const mdxComponents = {
  // Markdown elements
  a: Anchor,
  img: MdxImage,
  pre: CodeBlock,
  table: Table,
  // Components available directly in MDX files
  Callout,
  PullQuote,
  Stats,
  Figure,
  Gallery,
  Compare,
  Video,
  YouTube,
};