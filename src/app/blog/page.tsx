import { PostCard } from "@/components/PostCard";
import { getAllPosts } from "@/lib/content";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata = buildMetadata({
  title: "Denver Real Estate Blog",
  description: "Read practical Denver real estate guides, neighborhood analysis, and buying or selling advice.",
  path: "/blog"
});

export default function BlogIndexPage() {
  const posts = getAllPosts();

  return (
    <section>
      <h1>Blog</h1>
      <p className="page-intro">
        Long-form Denver real estate articles designed for buyers, sellers, and relocation clients.
      </p>
      <div className="grid cards-grid">
        {posts.map((post) => (
          <PostCard key={post.slug} post={post} />
        ))}
      </div>
    </section>
  );
}
