import type { MetadataRoute } from "next";
import { namesOfAllah, getNameSlug } from "@/lib/names";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = site.url;
  const staticPages = ["", "/names", "/favorites", "/projects", "/contact", "/about"].map((p) => ({
    url: `${base}${p}/`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: p === "" ? 1 : 0.8,
  }));
  const namePages = namesOfAllah.map((n) => ({
    url: `${base}/names/${getNameSlug(n)}/`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));
  return [...staticPages, ...namePages];
}
