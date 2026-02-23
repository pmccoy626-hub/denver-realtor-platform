export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  body: string[];
  publishedAt: string;
  updatedAt?: string;
  category: string;
  tags: string[];
  relatedSlugs: string[];
  coverImage: string;
};
