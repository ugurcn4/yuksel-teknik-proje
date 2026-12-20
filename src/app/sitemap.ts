import type { MetadataRoute } from "next";
import { locales } from "@/i18n/config";
import { getPublishedProjects } from "@/content/projects";
import { siteUrl } from "@/lib/site";

function alternatesFor(subPath = "") {
  const normalized = subPath ? (subPath.startsWith("/") ? subPath : `/${subPath}`) : "";
  return {
    languages: Object.fromEntries(locales.map((locale) => [locale, `${siteUrl}/${locale}${normalized}`])),
  };
}

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPaths = [
    { path: "", priority: 1, changeFrequency: "monthly" as const },
    { path: "/projeler", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/hakkimizda", priority: 0.8, changeFrequency: "monthly" as const },
  ];

  const staticEntries: MetadataRoute.Sitemap = staticPaths.flatMap((entry) =>
    locales.map((locale) => ({
      url: `${siteUrl}/${locale}${entry.path}`,
      changeFrequency: entry.changeFrequency,
      priority: entry.priority,
      alternates: alternatesFor(entry.path),
    })),
  );

  const projectEntries: MetadataRoute.Sitemap = getPublishedProjects().flatMap((project) => {
    const subPath = `/projeler/${project.slug}`;
    return locales.map((locale) => ({
      url: `${siteUrl}/${locale}${subPath}`,
      changeFrequency: "monthly",
      priority: project.featured ? 0.85 : 0.75,
      alternates: alternatesFor(subPath),
    }));
  });

  return [...staticEntries, ...projectEntries];
}
