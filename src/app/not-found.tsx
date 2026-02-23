import Link from "next/link";

export default function NotFound() {
  return (
    <section>
      <h1>Page not found</h1>
      <p>The content you are looking for does not exist.</p>
      <p>
        <Link href="/">Return to homepage</Link>
      </p>
    </section>
  );
}
