export const dynamic = "force-dynamic";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  CATEGORIES, getCategory, calculatorsInCategory,
} from "../../../lib/calculators";
import { getSettings } from "../../../lib/settings";
import CalcCard from "../../../components/CalcCard";

export function generateStaticParams() {
  return CATEGORIES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }) {
  const cat = getCategory(params.slug);
  if (!cat) return {};
  return { title: `${cat.name} Calculators`, description: cat.blurb };
}

export default async function CategoryPage({ params }) {
  const cat = getCategory(params.slug);
  if (!cat) notFound();
  const settings = await getSettings();
  const calcs = calculatorsInCategory(cat.slug).filter(
    (c) => settings.calculators[c.slug]?.enabled !== false
  );
  const others = CATEGORIES.filter((c) => c.slug !== cat.slug);
  return (
    <div className="wrap">
      <div className="crumbs">
        <Link href="/">Home</Link> / {cat.name}
      </div>
      <div className="page-head">
        <h1>{cat.name} calculators</h1>
        <p className="promise">{cat.blurb}</p>
      </div>
      <div className="grid grid-3">
        {calcs.map((c) => (
          <CalcCard key={c.slug} calc={c} />
        ))}
      </div>
      <section className="section">
        <div className="section-head">
          <h2>Other categories</h2>
          <div className="rule" />
        </div>
        <div className="grid grid-3">
          {others.map((o) => (
            <Link key={o.slug} href={`/category/${o.slug}`} className="calc-card">
              <span className="kicker">Category</span>
              <h3>{o.name}</h3>
              <p>{o.blurb}</p>
              <span className="go">Browse →</span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
