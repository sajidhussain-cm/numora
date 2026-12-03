import Link from "next/link";

export const metadata = {
  title: "Page not found",
};

// Branded 404 (build standard): a real HTTP 404 from Next's not-found
// convention, dressed in the Midnight & Amber identity with the routes a
// lost visitor most likely wants.
export default function NotFound() {
  return (
    <div className="wrap">
      <div className="notfound">
        <div className="nf-num">404</div>
        <h1>That page doesn&apos;t add up</h1>
        <p>
          The page you were looking for isn&apos;t here — it may have moved, or
          the address may have a digit out of place. The calculators are all
          still where you left them:
        </p>
        <div className="hero-cta" style={{ justifyContent: "center" }}>
          <Link href="/calculators" className="btn btn-primary">
            Browse all calculators
          </Link>
          <Link href="/" className="btn btn-outline">
            Back to the homepage
          </Link>
        </div>
      </div>
    </div>
  );
}
