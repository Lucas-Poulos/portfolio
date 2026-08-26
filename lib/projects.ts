import { allProjects } from "@/content/projects";
import type { Project } from "@/lib/types";

export function getAllProjects(): Project[] {
  return allProjects;
}

export function getFeaturedProjects(): Project[] {
  return allProjects.filter((p) => p.featured);
}

export function getAllProjectSlugs(): string[] {
  return allProjects.map((p) => p.slug);
}

export function getProjectBySlug(slug: string): Project | undefined {
  return allProjects.find((p) => p.slug === slug);
}

export function getAllTags(): string[] {
  const tags = new Set<string>();
  for (const project of allProjects) {
    for (const tag of project.tags) tags.add(tag);
  }
  return Array.from(tags).sort();
}
