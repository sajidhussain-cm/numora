export const dynamic = "force-dynamic";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  CATEGORIES, CATEGORY_IMAGES, getCategory, calculatorsInCategory,
} from "../../../lib/calculators";
import { getSettings } from "../../../lib/settings";
import CalcCard from "../../../components/CalcCard";

export function generateStaticParams() {
  return CATEGORIES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }) {
  const cat = getCategory(params.slug);
  if (!cat) return {};
  return {
    title: `${cat.name} Calculators`,
    description: cat.blurb,
    alternates: { canonical: `/category/${cat.slug}` },
  };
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
      {CATEGORY_IMAGES[cat.slug] ? (
        <img
          src={CATEGORY_IMAGES[cat.slug].src}
          alt={CATEGORY_IMAGES[cat.slug].alt}
          loading="lazy"
          style={{
            width: "100%", height: 220, objectFit: "cover", display: "block",
            borderRadius: 20, marginBottom: 28,
          }}
        />
      ) : null}
      <div className="grid grid-3">
        {calcs.map((c) => (
          <CalcCard key={c.slug} calc={c} />
        ))}
        {/* Balance the final row (QA finding M7): fill the empty slots with
            useful routes instead of leaving gaps. */}
        {[
          { href: "/calculators", kicker: "Everything", title: "All calculators", text: "The full catalogue across all four categories, in one index.", go: "Browse all →" },
          { href: "/guides", kicker: "Go deeper", title: "Read the guides", text: "The ideas behind the calculators, explained with real numbers.", go: "Browse guides →" },
        ]
          .slice(0, (3 - (calcs.length % 3)) % 3)
          .map((f) => (
            <Link key={f.href} href={f.href} className="calc-card">
              <span className="kicker">{f.kicker}</span>
              <h3>{f.title}</h3>
              <p>{f.text}</p>
              <span className="go">{f.go}</span>
            </Link>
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
