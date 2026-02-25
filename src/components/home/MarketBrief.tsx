import Link from "next/link";

export default function MarketBrief() {
  return (
    <section>
      <h2>Monthly Denver Market Brief</h2>
      <p className="market-brief-headline">[Dynamic Headline from Latest Market Report]</p>
      <div className="prose">
        <p>
          The Denver market shifts quickly. Each month, we publish a detailed analysis covering
          median pricing, inventory changes, days on market, and the strategic implications for
          buyers and sellers.
        </p>
        <p>
          This is not surface commentary. It is disciplined, actionable market intelligence.
        </p>
      </div>
      <p>
        <Link href="/market-updates" className="btn">
          View Latest Market Update
        </Link>
      </p>
    </section>
  );
}
