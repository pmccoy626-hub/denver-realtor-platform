import Link from "next/link";

export default function Hero() {
  return (
    <section className="hero">
      <div>
        <h1>Strategic Real Estate Decisions, Backed by Data — Built for Denver</h1>
        <p className="page-intro">
          We combine deep market analytics with neighborhood expertise to help you buy smarter, sell
          strategically, and build long-term value in Denver real estate.
        </p>
        <p>
          <Link href="/contact" className="btn">
            Schedule a Strategic Consultation
          </Link>
          {" · "}
          <Link href="/denver">Explore Denver Neighborhoods</Link>
        </p>
      </div>
    </section>
  );
}
