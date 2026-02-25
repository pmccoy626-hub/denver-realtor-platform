import Link from "next/link";

export default function CTA() {
  return (
    <section>
      <h2>Strategic Real Estate Advisory</h2>
      <div className="prose page-intro">
        <p>
          Whether you are buying your primary residence, selling a long-held property, or evaluating
          an investment opportunity, our objective remains the same:
        </p>
        <p>
          Clarity.
          <br />
          Confidence.
          <br />
          Disciplined execution.
        </p>
      </div>
      <p>
        <Link href="/contact" className="btn">
          Schedule a Strategic Consultation
        </Link>
      </p>
    </section>
  );
}
