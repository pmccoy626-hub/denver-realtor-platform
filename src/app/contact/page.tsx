import { buildMetadata } from "@/lib/seo/metadata";

export const metadata = buildMetadata({
  title: "Contact | Denver Property Advisors",
  description: "Schedule a strategic consultation. Reach out by email or phone.",
  path: "/contact"
});

export default function ContactPage() {
  return (
    <section>
      <h1>Contact</h1>
      <p className="page-intro">
        Ready to discuss your next move? Reach out by email or phone and we&apos;ll get back to you
        promptly.
      </p>
      <div className="prose">
        <p>
          <strong>Email:</strong>{" "}
          <a href="mailto:pmccoy626@gmail.com">pmccoy626@gmail.com</a>
        </p>
        <p>
          <strong>Phone:</strong>{" "}
          <a href="tel:+13193250668">319-325-0668</a>
        </p>
      </div>
    </section>
  );
}
