import type { MetadataRoute } from "next";
import { getIndexablePosts } from "@/lib/blog";
import { site } from "@/content/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = site.url;

  const routes: MetadataRoute.Sitemap = [
    {
      url: `${base}/`,
      changeFrequency: "weekly",
      priority: 1,
      lastModified: new Date().toISOString(),
    },
    {
      url: `${base}/blog/`,
      changeFrequency: "weekly",
      priority: 0.8,
      lastModified: new Date().toISOString(),
    },
  ];

  // Only include full-content on-site articles (exclude thin LinkedIn redirect stubs)
  const posts = getIndexablePosts().map((post) => {
    const parsedDate = post.date ? new Date(post.date) : null;
    const validDate =
      parsedDate && Number.isFinite(parsedDate.getTime())
        ? parsedDate.toISOString()
        : undefined;
    return {
      url: `${base}/blog/${post.slug}/`,
      changeFrequency: "monthly" as const,
      priority: post.featured ? 0.8 : 0.7,
      lastModified: validDate,
    };
  });

  return [...routes, ...posts];
}
