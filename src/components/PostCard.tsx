import Link from "next/link";
import { Post } from "@/types/post";
import { TagList } from "@/components/TagList";

type PostCardProps = {
  post: Post;
};

export function PostCard({ post }: PostCardProps) {
  return (
    <article className="card">
      <h2>
        <Link href={`/blog/${post.slug}`}>{post.title}</Link>
      </h2>
      <p className="meta">
        <time dateTime={post.publishedAt}>
          {new Date(post.publishedAt).toLocaleDateString("en-US", {
            year: "numeric",
            month: "long",
            day: "numeric"
          })}
        </time>
      </p>
      <p>{post.excerpt}</p>
      <TagList tags={[post.category, ...post.tags]} />
    </article>
  );
}
