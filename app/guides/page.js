import Link from "next/link";
import { GUIDES } from "../../lib/guides";

export const metadata = {
  title: "Guides",
  description:
    "Numora's long-form guides — compound interest, BMI and GPA explained with real numbers and the working shown.",
};

export default function GuidesIndex() {
  return (
    <div className="wrap">
      <div className="crumbs">Home / Guides</div>
      <div className="page-head">
        <h1>Guides</h1>
        <p className="promise">
          The ideas behind the calculators, explained properly — real numbers,
          honest limits, and no advice we wouldn&apos;t print next to the
          formula.
        </p>
      </div>
      <div className="grid grid-3">
        {GUIDES.map((g) => (
          <Link key={g.slug} href={`/guides/${g.slug}`} className="calc-card">
            <span className="kicker">{g.category} · {g.readingTime}</span>
            <h3>{g.title}</h3>
            <p>{g.description}</p>
            <span className="go">Read the guide →</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
