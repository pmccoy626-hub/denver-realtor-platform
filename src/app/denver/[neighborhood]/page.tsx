import Image from "next/image";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { getAllNeighborhoods, getNeighborhoodBySlug } from "@/lib/content";
import { buildMetadata } from "@/lib/seo/metadata";
import { neighborhoodJsonLd } from "@/lib/seo/structuredData";

type NeighborhoodPageProps = {
  params: { neighborhood: string };
};

export function generateStaticParams() {
  return getAllNeighborhoods().map((neighborhood) => ({
    neighborhood: neighborhood.slug
  }));
}

export function generateMetadata({ params }: NeighborhoodPageProps) {
  const neighborhood = getNeighborhoodBySlug(params.neighborhood);

  if (!neighborhood) {
    return buildMetadata({
      title: "Neighborhood Not Found",
      description: "This neighborhood page does not exist.",
      path: `/denver/${params.neighborhood}`
    });
  }

  return buildMetadata({
    title: `${neighborhood.name} Real Estate Guide`,
    description: neighborhood.description,
    path: `/denver/${neighborhood.slug}`
  });
}

export default function NeighborhoodPage({ params }: NeighborhoodPageProps) {
  const neighborhood = getNeighborhoodBySlug(params.neighborhood);
  if (!neighborhood) notFound();

  return (
    <article className="prose">
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Denver", href: "/denver" },
          { label: neighborhood.name }
        ]}
      />
      <h1>{neighborhood.name}</h1>
      <Image src={neighborhood.coverImage} alt={neighborhood.name} width={900} height={520} />
      <p>{neighborhood.description}</p>
      <p className="meta">Current median price estimate: {neighborhood.medianPrice}</p>
      <h2>Highlights</h2>
      <ul>
        {neighborhood.highlights.map((highlight) => (
          <li key={highlight}>{highlight}</li>
        ))}
      </ul>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(neighborhoodJsonLd(neighborhood)) }}
      />
    </article>
  );
}
