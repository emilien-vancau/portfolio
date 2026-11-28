import { readFile } from "node:fs/promises";
import path from "node:path";
import type { ReactElement } from "react";
import type { Root } from "hast";
import { compileMDX } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import rehypeSlug from "rehype-slug";
import rehypeAutolinkHeadings, {
  type Options as AutolinkOptions,
} from "rehype-autolink-headings";
import rehypeKatex from "rehype-katex";
import rehypeShiki, { type RehypeShikiOptions } from "@shikijs/rehype";
import {
  transformerMetaHighlight,
  transformerNotationDiff,
  transformerNotationHighlight,
} from "@shikijs/transformers";
import type { ShikiTransformer } from "shiki";
import { mdxComponents } from "../components/mdx";

export type Heading = { id: string; text: string; depth: 2 | 3 };

export type ProjectArticle = {
  content: ReactElement;
  headings: Heading[];
  readingTime: number;
};

const CONTENT_DIR = path.join(process.cwd(), "content", "projects");

/* ---------------------------------------------------------------
   Collect titles h2/h3 (after rehype-slug, with their id to build the table of content)
--------------------------------------------------------------- */
type HastNode = {
  type: string;
  tagName?: string;
  value?: string;
  properties?: Record<string, unknown>;
  children?: HastNode[];
};

const textOf = (node: HastNode): string =>
  node.value ?? node.children?.map(textOf).join("") ?? "";

function collect(node: HastNode, out: Heading[]) {
  if (node.type === "element" && (node.tagName === "h2" || node.tagName === "h3")) {
    const id = node.properties?.id;
    // "footnote-label" is the title (masked) in the note section
    if (typeof id === "string" && id !== "footnote-label") {
      out.push({
        id,
        text: textOf(node).trim(),
        depth: node.tagName === "h2" ? 2 : 3,
      });
    }
    return;
  }
  node.children?.forEach((child) => collect(child, out));
}

const rehypeCollectHeadings = (out: Heading[]) => () => (tree: Root) => {
  collect(tree as HastNode, out);
};

/* ---------------------------------------------------------------
   Code: title via ```py title="file.py"
--------------------------------------------------------------- */
const transformerTitle: ShikiTransformer = {
  name: "code-title",
  pre(node) {
    const raw = this.options.meta?.__raw ?? "";
    const title = /title="([^"]+)"/.exec(raw)?.[1];
    if (title) node.properties["data-title"] = title;
  },
};

const shikiOptions: RehypeShikiOptions = {
  // Two themes → CSS variables --shiki-light / --shiki-dark,
  // selected later by .theme-pro / .theme-astro (see article.css).
  themes: { light: "github-light", dark: "night-owl" },
  defaultColor: false,
  defaultLanguage: "text",
  fallbackLanguage: "text",
  transformers: [
    transformerNotationHighlight(), // // [!code highlight]
    transformerNotationDiff(), //      // [!code ++]  // [!code --]
    transformerMetaHighlight(), //     ```py {1,3-4}
    transformerTitle,
  ],
};

const autolinkOptions: AutolinkOptions = {
  behavior: "append",
  properties: { className: ["heading-anchor"], ariaLabel: "Link to this section" },
  content: { type: "text", value: "#" },
};

/* ---------------------------------------------------------------
   Load an article. Null if file doesn't exist
   (the project page is display without the article body).
--------------------------------------------------------------- */
export async function loadProjectArticle(
  variant: "pro" | "astro",
  slug: string,
): Promise<ProjectArticle | null> {
  if (!/^[a-z0-9-]+$/.test(slug)) return null;

  let source: string;
  try {
    source = await readFile(path.join(CONTENT_DIR, variant, `${slug}.mdx`), "utf8");
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return null;
    throw error;
  }

  const headings: Heading[] = [];

  const { content } = await compileMDX({
    source,
    components: mdxComponents,
    options: {
      // Trusted content (your own files): allow JavaScript expressions
      // in props, e.g. images={[{ src: "…" }]}.
      blockJS: false,
      mdxOptions: {
        remarkPlugins: [remarkGfm, remarkMath],
        rehypePlugins: [
          rehypeSlug,
          rehypeCollectHeadings(headings),
          [rehypeAutolinkHeadings, autolinkOptions],
          rehypeKatex,
          [rehypeShiki, shikiOptions],
        ],
        remarkRehypeOptions: {
          footnoteLabel: "Notes",
          footnoteBackLabel: "Back to content",
        },
      },
    },
  });

  const words = source.trim().split(/\s+/).length;

  return {
    content,
    headings,
    readingTime: Math.max(1, Math.round(words / 220)),
  };
}