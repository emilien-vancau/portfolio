import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProjectPage from "@/components/ProjectPage";
import { getProjectBySlug, getProjectSlugs } from "@/lib/data";

export const dynamicParams = false;

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getProjectSlugs("pro").map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug("pro", slug);
  if (!project) return {};
  return {
    title: `${project.title} — Vancauwenberghe Emilien`,
    description: project.description,
  };
}

export default async function ProProjectRoute({ params }: Props) {
  const { slug } = await params;
  const project = getProjectBySlug("pro", slug);
  if (!project) notFound();
  return <ProjectPage project={project} variant="pro" />;
}