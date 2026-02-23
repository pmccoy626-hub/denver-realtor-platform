import Link from "next/link";
import { getAllMarketUpdates } from "@/lib/content";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata = buildMetadata({
  title: "Denver Market Updates",
  description: "Monthly Denver housing market updates with concise trend coverage and actionable context.",
  path: "/market-updates"
});

export default function MarketUpdatesIndexPage() {
  const updates = getAllMarketUpdates();

  return (
    <section>
      <h1>Market Updates</h1>
      <p className="page-intro">Monthly snapshots of Denver market activity, pricing pressure, and inventory movement.</p>
      <div className="grid">
        {updates.map((update) => (
          <article key={`${update.year}-${update.month}`} className="card">
            <h2>
              <Link href={`/market-updates/${update.year}/${update.month}`}>{update.title}</Link>
            </h2>
            <p className="meta">
              <time dateTime={update.publishedAt}>
                {new Date(update.publishedAt).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric"
                })}
              </time>
            </p>
            <p>{update.excerpt}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
