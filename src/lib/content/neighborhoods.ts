import { neighborhoods } from "@/content/neighborhoods";

export function getAllNeighborhoods() {
  return neighborhoods;
}

export function getNeighborhoodBySlug(slug: string) {
  return neighborhoods.find((neighborhood) => neighborhood.slug === slug);
}
