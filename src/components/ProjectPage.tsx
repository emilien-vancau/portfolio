import "@/components/mdx/article.css";
import "katex/dist/katex.min.css";

import Eyebrow from "./Eyebrow";
import FlowGradientVideo from "./FlowGradientVideo";
import StarField from "./StarField";
import StatusTag from "./StatusTag";
import Tag from "./Tag";
import Toc from "./Toc";
import type { Project } from "@/lib/data";
import type { ProjectArticle } from "@/lib/mdx";
import { withBase } from "@/lib/paths";

type Variant = "pro" | "astro";

const copy = {
  pro: {
    backHref: "/#projets",
    backLabel: "← All personal projects",
    eyebrow: "Personal project",
  },
  astro: {
    backHref: "/astro#observations",
    backLabel: "← All observations & projects",
    eyebrow: "Observation & project",
  },
} as const;

export default function ProjectPage({
  project,
  variant,
  article,
}: {
  project: Project;
  variant: Variant;
  article: ProjectArticle | null;
}) {
  const isAstro = variant === "astro";
  const c = copy[variant];
  const hasToc = !!article && article.headings.length >= 3;

  const backLinkClass =
    "text-sm underline underline-offset-4 decoration-2 transition-colors " +
    (isAstro
      ? "text-[#a7e0e7] decoration-[#2d3085] hover:text-white"
      : "text-[#2d3085] decoration-[#a7e0e7] hover:text-[#152451]");

  const headerInner = (
    <div className="relative z-10 mx-auto flex max-w-4xl flex-col gap-6 px-6 py-14 md:py-20">
      <a href={withBase(c.backHref)} className={backLinkClass + " self-start"}>
        {c.backLabel}
      </a>

      <div>
        <Eyebrow variant={variant}>
          {c.eyebrow}
          {project.period ? ` · ${project.period}` : ""}
          {article ? ` · ${article.readingTime} min read` : ""}
        </Eyebrow>
        <h1
          className={
            "text-4xl font-semibold leading-[1.1] tracking-tight md:text-6xl " +
            (isAstro ? "text-[#e5ebeb]" : "text-[#152451]")
          }
          style={isAstro ? { fontFamily: "var(--font-display-astro)" } : undefined}
        >
          {project.title}
        </h1>
      </div>

      <p
        className={
          "max-w-3xl text-lg leading-relaxed md:text-xl " +
          (isAstro ? "text-[#C2CEE1]" : "text-[#364165]")
        }
      >
        {project.description}
      </p>

      <div className="flex flex-wrap items-center gap-4">
        <StatusTag status={project.statusTag} />
        {project.href && (
          <a
            href={project.href}
            target="_blank"
            rel="noopener noreferrer"
            className={
              "rounded-full px-6 py-3 text-sm font-medium transition-colors " +
              (isAstro
                ? "bg-[#a7e0e7] text-[#0a1230] hover:bg-white"
                : "bg-[#152451] text-white hover:bg-[#2d3085]")
            }
          >
            Visit project ↗
          </a>
        )}
      </div>

      {project.tags.length > 0 && (
        <div>
          <p className={"meta-label mb-2 " + (isAstro ? "text-[#a7e0e7]" : "text-[#2d3085]")}>
            {isAstro ? "Topics" : "Tools & technologies"}
          </p>
          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <Tag key={tag} variant={variant}>
                {tag}
              </Tag>
            ))}
          </div>
        </div>
      )}
    </div>
  );

  return (
    <div className={(isAstro ? "theme-astro bg-[#0a1230]" : "theme-pro") + " min-h-screen"}>
      {/* ------------------------------------------------------ HEADER */}
      {isAstro ? (
        <section className="relative isolate overflow-hidden border-b border-[#26315f]">
          <StarField count={90} className="z-0" />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(45,48,133,0.35),_transparent_60%)]"
          />
          {headerInner}
        </section>
      ) : (
        <section className="gradient-denchou">
          <FlowGradientVideo />
          {headerInner}
        </section>
      )}

      {/* --------------------------------------------------------- BODY */}
      <article className="relative mx-auto max-w-4xl px-6 py-14 md:py-20">
        {hasToc && (
          <>
            {/* < 2xl: collapsible block above the text */}
            <details className="toc-details 2xl:hidden">
              <summary>On this page</summary>
              <Toc headings={article.headings} showTitle={false} />
            </details>
            {/* ≥ 2xl: sticky column in the right margin */}
            <aside className="absolute left-full top-0 ml-4 hidden h-full w-56 pt-14 md:pt-20 2xl:block">
              <div className="sticky top-28">
                <Toc headings={article.headings} />
              </div>
            </aside>
          </>
        )}

        {article && <div className="article">{article.content}</div>}

        <div
          className={
            "mt-16 border-t pt-8 " + (isAstro ? "border-[#26315f]" : "border-[#c9d2e0]")
          }
        >
          <a href={withBase(c.backHref)} className={backLinkClass}>
            {c.backLabel}
          </a>
        </div>
      </article>
    </div>
  );
}