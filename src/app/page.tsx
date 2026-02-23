import Image from "next/image";
import Link from "next/link";
import { PostCard } from "@/components/PostCard";
import { getAllMarketUpdates, getAllNeighborhoods, getAllPosts } from "@/lib/content";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata = buildMetadata({
  title: "Denver Realtor Insights | SEO-Ready Content Platform",
  description:
    "Explore Denver real estate insights with blog content, neighborhood hubs, and monthly market updates.",
  path: "/"
});

export default function HomePage() {
  const posts = getAllPosts().slice(0, 2);
  const neighborhoods = getAllNeighborhoods();
  const updates = getAllMarketUpdates();

  return (
    <div className="grid">
      <section className="hero">
        <div>
          <h1>Denver Real Estate Content Hub</h1>
          <p className="page-intro">
            A clean, SEO-first foundation for publishing market insights, neighborhood guides, and blog posts.
          </p>
          <p>
            <Link href="/blog">Read Blog</Link> · <Link href="/denver">Explore Neighborhoods</Link> ·{" "}
            <Link href="/market-updates">View Market Updates</Link>
          </p>
        </div>
        <Image
          src="/images/denver-skyline.svg"
          alt="Denver skyline illustration"
          width={640}
          height={420}
          priority
        />
      </section>

      <section>
        <h2>Recent Blog Posts</h2>
        <div className="grid cards-grid">
          {posts.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      </section>

      <section>
        <h2>Neighborhood Hubs</h2>
        <ul>
          {neighborhoods.map((n) => (
            <li key={n.slug}>
              <Link href={`/denver/${n.slug}`}>{n.name}</Link> - {n.description}
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2>Latest Market Updates</h2>
        <ul>
          {updates.map((update) => (
            <li key={`${update.year}-${update.month}`}>
              <Link href={`/market-updates/${update.year}/${update.month}`}>{update.title}</Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
