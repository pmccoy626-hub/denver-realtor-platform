import Link from "next/link";

const neighborhoods = [
  { name: "Wash Park", href: "/denver/wash-park" },
  { name: "Hilltop", href: "/denver/hilltop" },
  { name: "Cherry Creek", href: "/denver/cherry-creek" },
  { name: "Belcaro", href: "/denver/belcaro" },
  { name: "Virginia Vale", href: "/denver/virginia-vale" },
  { name: "Virginia Village", href: "/denver/virginia-village" }
];

export default function NeighborhoodHub() {
  return (
    <section>
      <h2>Denver Neighborhood Intelligence</h2>
      <p className="page-intro">
        Explore pricing trends, lifestyle insights, and current inventory across Denver&apos;s most
        desirable communities.
      </p>
      <ul className="neighborhood-links">
        {neighborhoods.map(({ name, href }) => (
          <li key={href}>
            <Link href={href}>{name}</Link>
          </li>
        ))}
      </ul>
      <p className="prose">
        Each neighborhood guide includes market analysis, livability insights, buyer and seller
        considerations, and long-term value outlook.
      </p>
    </section>
  );
}
