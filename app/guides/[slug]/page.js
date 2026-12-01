import Link from "next/link";
import { notFound } from "next/navigation";
import { GUIDES, getGuide } from "../../../lib/guides";
import { getCalculator } from "../../../lib/calculators";
import CalcCard from "../../../components/CalcCard";

export function generateStaticParams() {
  return GUIDES.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }) {
  const g = getGuide(params.slug);
  if (!g) return {};
  return {
    title: g.title,
    description: g.description,
    alternates: { canonical: `/guides/${g.slug}` },
  };
}

export default function GuidePage({ params }) {
  const g = getGuide(params.slug);
  if (!g) notFound();
  const related = (g.relatedCalcs || [])
    .map((s) => getCalculator(s))
    .filter(Boolean);
  return (
    <div className="wrap">
      <div className="crumbs">
        <Link href="/">Home</Link> / <Link href="/guides">Guides</Link> /{" "}
        {g.category}
      </div>
      <div className="page-head" style={{ maxWidth: 820 }}>
        <h1 style={{ fontSize: "clamp(28px, 4vw, 40px)" }}>{g.title}</h1>
        <p className="promise">
          {g.category} · {g.readingTime}
        </p>
      </div>
      <article className="guide" style={{ paddingTop: 6 }}>
        <p style={{ fontSize: 18 }}>{g.intro}</p>
        {g.sections.map((s) => (
          <section key={s.heading}>
            <h2>{s.heading}</h2>
            {s.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
            {s.bullets ? (
              <ul>
                {s.bullets.map((b, i) => (
                  <li key={i}>{b}</li>
                ))}
              </ul>
            ) : null}
          </section>
        ))}
      </article>
      {related.length > 0 && (
        <section className="section" style={{ paddingBottom: 10 }}>
          <div className="section-head">
            <h2>Put it into practice</h2>
            <div className="rule" />
          </div>
          <div className="grid grid-3">
            {related.map((c) => (
              <CalcCard key={c.slug} calc={c} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
