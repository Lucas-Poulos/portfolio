import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { getAllProjectSlugs } from "@/lib/projects";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${site.url}/`, changeFrequency: "monthly", priority: 1 },
    { url: `${site.url}/projects/`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${site.url}/experience/`, changeFrequency: "yearly", priority: 0.6 },
    { url: `${site.url}/about/`, changeFrequency: "yearly", priority: 0.6 },
  ];

  const projectRoutes: MetadataRoute.Sitemap = getAllProjectSlugs().map((slug) => ({
    url: `${site.url}/projects/${slug}/`,
    changeFrequency: "yearly",
    priority: 0.8,
  }));

  return [...staticRoutes, ...projectRoutes];
}
