import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { getAllMarketUpdates, getMarketUpdate } from "@/lib/content";
import { buildMetadata } from "@/lib/seo/metadata";

type MarketUpdatePageProps = {
  params: { year: string; month: string };
};

export function generateStaticParams() {
  return getAllMarketUpdates().map((update) => ({
    year: update.year,
    month: update.month
  }));
}

export function generateMetadata({ params }: MarketUpdatePageProps) {
  const update = getMarketUpdate(params.year, params.month);

  if (!update) {
    return buildMetadata({
      title: "Market Update Not Found",
      description: "This monthly market update does not exist.",
      path: `/market-updates/${params.year}/${params.month}`
    });
  }

  return buildMetadata({
    title: update.title,
    description: update.excerpt,
    path: `/market-updates/${update.year}/${update.month}`
  });
}

export default function MarketUpdatePage({ params }: MarketUpdatePageProps) {
  const update = getMarketUpdate(params.year, params.month);
  if (!update) notFound();

  return (
    <article className="prose">
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Market Updates", href: "/market-updates" },
          { label: `${update.year}-${update.month}` }
        ]}
      />
      <h1>{update.title}</h1>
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
      {update.body.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
    </article>
  );
}
