import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProjectPage from "@/components/ProjectPage";
import { getProjectBySlug, getProjectSlugs } from "@/lib/data";
import { loadProjectArticle } from "@/lib/mdx";

export const dynamicParams = false;

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getProjectSlugs("astro").map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug("astro", slug);
  if (!project) return {};
  return {
    title: `${project.title} — Vancauwenberghe Emilien`,
    description: project.description,
  };
}

export default async function ProProjectRoute({ params }: Props) {
  const { slug } = await params;
  const project = getProjectBySlug("astro", slug);
  if (!project) notFound();
  const article = await loadProjectArticle("astro", slug);
  return <ProjectPage project={project} variant="astro" article={article} />;
}