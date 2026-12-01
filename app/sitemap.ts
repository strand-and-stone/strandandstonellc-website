import type { MetadataRoute } from "next";
import { projects } from "./data/projects";

const BASE = "https://www.strandandstonellc.com";

const PAGE_LASTMOD: Record<string, string> = {
  "/": "2026-10-24T05:35:59Z",
  "/projects": "2026-10-24T05:35:59Z",
  "/services": "2026-10-24T05:35:59Z",
  "/contact": "2026-10-24T05:35:59Z",
  "/projects/wyd": "2026-10-24T05:35:59Z",
  "/projects/real-authenticator": "2026-10-24T05:35:59Z",
  "/projects/elfie-spot-finder": "2026-10-24T05:35:59Z",
  "/projects/syncupalarm": "2026-10-24T05:35:59Z",
  "/ethos": "2026-11-23T22:42:47Z",
  "/privacy": "2026-11-23T22:42:47Z",
  "/terms": "2026-10-24T05:43:11Z",
};

function lastModifiedFor(path: string): Date {
  const iso = PAGE_LASTMOD[path];
  if (!iso) {
    throw new Error(`Missing sitemap lastmod for ${path}`);
  }
  return new Date(iso);
}

export default function sitemap(): MetadataRoute.Sitemap {
  const projectPages = projects.map((p) => ({
    url: `${BASE}/projects/${p.slug}`,
    lastModified: lastModifiedFor(`/projects/${p.slug}`),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  return [
    { url: BASE, lastModified: lastModifiedFor("/"), changeFrequency: "monthly", priority: 1.0 },
    { url: `${BASE}/projects`, lastModified: lastModifiedFor("/projects"), changeFrequency: "weekly", priority: 0.9 },
    { url: `${BASE}/ethos`, lastModified: lastModifiedFor("/ethos"), changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/services`, lastModified: lastModifiedFor("/services"), changeFrequency: "monthly", priority: 0.85 },
    { url: `${BASE}/contact`, lastModified: lastModifiedFor("/contact"), changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/privacy`, lastModified: lastModifiedFor("/privacy"), changeFrequency: "monthly", priority: 0.4 },
    { url: `${BASE}/terms`, lastModified: lastModifiedFor("/terms"), changeFrequency: "monthly", priority: 0.4 },
    ...projectPages,
  ];
}
