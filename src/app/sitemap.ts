import { MetadataRoute } from "next";
import { getAllMarketUpdates, getAllNeighborhoods, getAllPosts } from "@/lib/content";
import { absoluteUrl } from "@/lib/seo/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ["/", "/blog", "/denver", "/market-updates"].map((route) => ({
    url: absoluteUrl(route),
    changeFrequency: "weekly" as const,
    priority: route === "/" ? 1 : 0.8
  }));

  const postRoutes = getAllPosts().map((post) => ({
    url: absoluteUrl(`/blog/${post.slug}`),
    lastModified: post.updatedAt ?? post.publishedAt,
    changeFrequency: "monthly" as const,
    priority: 0.7
  }));

  const neighborhoodRoutes = getAllNeighborhoods().map((neighborhood) => ({
    url: absoluteUrl(`/denver/${neighborhood.slug}`),
    changeFrequency: "monthly" as const,
    priority: 0.7
  }));

  const marketUpdateRoutes = getAllMarketUpdates().map((update) => ({
    url: absoluteUrl(`/market-updates/${update.year}/${update.month}`),
    lastModified: update.publishedAt,
    changeFrequency: "monthly" as const,
    priority: 0.7
  }));

  return [...staticRoutes, ...postRoutes, ...neighborhoodRoutes, ...marketUpdateRoutes];
}
