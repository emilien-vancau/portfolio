export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const withBase = (path: string) =>
  path.startsWith("/") ? `${BASE_PATH}${path}` : path;

export const projectPath = (variant: "pro" | "astro", slug: string) =>
  variant === "astro" ? `/astro/projects/${slug}` : `/projects/${slug}`;