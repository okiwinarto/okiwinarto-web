import type { MetadataRoute } from "next";
import { APPS_DATA } from "@/data/apps";
import { getAllNotes } from "@/lib/notes";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://okiwinarto.com";
  const now = new Date();

  const staticRoutes = ["", "/apps", "/lab", "/notes", "/about", "/cv", "/contact", "/links"].map(
    (route) => ({
      url: `${siteUrl}${route}`,
      lastModified: now,
      changeFrequency: (route === "" ? "weekly" : "monthly") as "weekly" | "monthly",
      priority: route === "" ? 1 : 0.8,
    })
  );

  const appRoutes = APPS_DATA.map((app) => ({
    url: `${siteUrl}/apps/${app.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const noteRoutes = getAllNotes().map((note) => ({
    url: `${siteUrl}/notes/${note.slug}`,
    lastModified: new Date(note.date),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...appRoutes, ...noteRoutes];
}
