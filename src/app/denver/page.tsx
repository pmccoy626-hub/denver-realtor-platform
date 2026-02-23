import Image from "next/image";
import Link from "next/link";
import { getAllNeighborhoods } from "@/lib/content";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata = buildMetadata({
  title: "Denver Neighborhood Hubs",
  description: "Explore neighborhood-level real estate hubs across Denver with market context and lifestyle highlights.",
  path: "/denver"
});

export default function DenverHubPage() {
  const neighborhoods = getAllNeighborhoods();

  return (
    <section>
      <h1>Denver Neighborhoods</h1>
      <p className="page-intro">
        Neighborhood hubs are designed to support local SEO while giving clients clear, useful local market context.
      </p>
      <div className="grid cards-grid">
        {neighborhoods.map((neighborhood) => (
          <article key={neighborhood.slug} className="card">
            <Image
              src={neighborhood.coverImage}
              alt={`${neighborhood.name} neighborhood`}
              width={600}
              height={360}
            />
            <h2>
              <Link href={`/denver/${neighborhood.slug}`}>{neighborhood.name}</Link>
            </h2>
            <p>{neighborhood.description}</p>
            <p className="meta">Median Home Price: {neighborhood.medianPrice}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
