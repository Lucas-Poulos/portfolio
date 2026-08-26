import { allProjects } from "@/content/projects";
import { withImageOverrides } from "@/lib/projectImages";
import type { Project } from "@/lib/types";

/** All projects with any real images.json overrides applied. */
function resolvedProjects(): Project[] {
  return allProjects.map(withImageOverrides);
}

export function getAllProjects(): Project[] {
  return resolvedProjects();
}

export function getFeaturedProjects(): Project[] {
  return resolvedProjects().filter((p) => p.featured);
}

export function getAllProjectSlugs(): string[] {
  return allProjects.map((p) => p.slug);
}

export function getProjectBySlug(slug: string): Project | undefined {
  const project = allProjects.find((p) => p.slug === slug);
  return project ? withImageOverrides(project) : undefined;
}

export function getAllTags(): string[] {
  const tags = new Set<string>();
  for (const project of allProjects) {
    for (const tag of project.tags) tags.add(tag);
  }
  return Array.from(tags).sort();
}
