import { MetadataRoute } from "next";
import { solutionsData } from "@/content/solutions";
import { projectsData } from "@/content/projects";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://dreamzinteriorspune.in";
  const now = new Date();

  const staticPages = [
    "",
    "/commercial-interiors-pune",
    "/solutions",
    "/projects",
    "/process",
    "/about",
    "/faqs",
    "/contact",
    "/privacy",
    "/terms",
  ].map((route) => ({
    url: `${siteUrl}${route}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority:
      route === ""
        ? 1.0
        : route === "/commercial-interiors-pune"
        ? 0.95
        : route.startsWith("/solutions") || route.startsWith("/projects")
        ? 0.85
        : 0.65,
  }));

  const solutionPages = solutionsData.map((sol) => ({
    url: `${siteUrl}/solutions/${sol.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.9,
  }));

  const projectPages = projectsData.map((proj) => ({
    url: `${siteUrl}/projects/${proj.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  return [...staticPages, ...solutionPages, ...projectPages];
}
