import type { MetadataRoute } from "next";
import { getAreas, getPosts, getServices } from "@/lib/data";
import { siteUrl } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [services, posts, areas] = await Promise.all([getServices(), getPosts(), getAreas()]);
  const base = siteUrl();

  // Use the most recent content change as lastModified for the static routes
  // (avoids a changing timestamp on every request, which Google ignores).
  const modified = [
    ...services.map((item) => item.updatedAt),
    ...posts.map((item) => item.updatedAt || item.date),
    ...areas.map((item) => item.updatedAt),
  ]
    .filter((value): value is string => Boolean(value))
    .map((value) => new Date(value).getTime())
    .filter((value) => Number.isFinite(value));
  const lastModified = modified.length ? new Date(Math.max(...modified)) : undefined;

  const staticRoutes: Array<{
    path: string;
    changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
    priority: number;
  }> = [
    { path: "/", changeFrequency: "daily", priority: 1 },
    { path: "/services", changeFrequency: "weekly", priority: 0.9 },
    { path: "/areas", changeFrequency: "weekly", priority: 0.85 },
    { path: "/gallery", changeFrequency: "monthly", priority: 0.6 },
    { path: "/packages", changeFrequency: "weekly", priority: 0.8 },
    { path: "/blog", changeFrequency: "weekly", priority: 0.8 },
    { path: "/about", changeFrequency: "monthly", priority: 0.7 },
    { path: "/contact", changeFrequency: "monthly", priority: 0.8 },
    { path: "/join", changeFrequency: "monthly", priority: 0.4 },
    { path: "/privacy", changeFrequency: "yearly", priority: 0.3 },
    { path: "/terms", changeFrequency: "yearly", priority: 0.3 },
  ];

  return [
    ...staticRoutes.map((route) => ({
      url: `${base}${route.path === "/" ? "/" : route.path}`,
      lastModified,
      changeFrequency: route.changeFrequency,
      priority: route.priority,
    })),
    ...services.map((service) => ({
      url: `${base}/services/${service.slug}`,
      lastModified: service.updatedAt ? new Date(service.updatedAt) : undefined,
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),
    ...posts.map((post) => ({
      url: `${base}/blog/${post.slug}`,
      lastModified: new Date(post.updatedAt || post.date),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...areas.map((area) => ({
      url: `${base}/areas/${area.slug}`,
      lastModified: area.updatedAt ? new Date(area.updatedAt) : undefined,
      changeFrequency: "monthly" as const,
      priority: 0.75,
    })),
  ];
}
