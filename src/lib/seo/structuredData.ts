import { absoluteUrl } from "@/lib/seo/site";
import { Post } from "@/types/post";
import { Neighborhood } from "@/types/neighborhood";

export function articleJsonLd(post: Post) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt ?? post.publishedAt,
    mainEntityOfPage: absoluteUrl(`/blog/${post.slug}`),
    author: {
      "@type": "Person",
      name: "Denver Realtor Team"
    },
    publisher: {
      "@type": "Organization",
      name: "Denver Realtor Insights"
    }
  };
}

export function neighborhoodJsonLd(neighborhood: Neighborhood) {
  return {
    "@context": "https://schema.org",
    "@type": "Place",
    name: neighborhood.name,
    description: neighborhood.description,
    url: absoluteUrl(`/denver/${neighborhood.slug}`)
  };
}
