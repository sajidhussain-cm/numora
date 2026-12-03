export const dynamic = "force-dynamic";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  CALCULATORS, getCalculator, getCategory, calculatorsInCategory,
} from "../../../lib/calculators";
import { getSettings } from "../../../lib/settings";
import { CALC_COMPONENTS } from "../../../components/calcs";
import Guide from "../../../components/Guide";
import CalcCard from "../../../components/CalcCard";
import TrackRecent from "../../../components/TrackRecent";

export function generateStaticParams() {
  return CALCULATORS.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }) {
  const calc = getCalculator(params.slug);
  if (!calc) return {};
  return {
    title: calc.name,
    description: calc.short,
    alternates: { canonical: `/calculators/${calc.slug}` },
    openGraph: {
      title: `${calc.name} — with the working shown | Numora`,
      description: calc.short,
      url: `/calculators/${calc.slug}`,
    },
  };
}

export default async function CalculatorPage({ params }) {
  const calc = getCalculator(params.slug);
  if (!calc) notFound();
  const settings = await getSettings();
  if (settings.calculators[calc.slug]?.enabled === false) notFound();
  const Instrument = CALC_COMPONENTS[calc.component];
  const cat = getCategory(calc.category);
  const related = calculatorsInCategory(calc.category)
    .filter(
      (c) => c.slug !== calc.slug && settings.calculators[c.slug]?.enabled !== false
    )
    .slice(0, 3);
  return (
    <div className="wrap">
      <TrackRecent slug={calc.slug} />
      <div className="crumbs">
        <Link href="/">Home</Link> /{" "}
        <Link href={`/category/${cat.slug}`}>{cat.name}</Link> / {calc.name}
      </div>
      <div className="page-head">
        <h1>{calc.name}</h1>
        <p className="promise">{calc.short}</p>
      </div>

      <div className="calc-layout">
        <Instrument />
      </div>

      <Guide guide={calc.guide} calcName={calc.name.toLowerCase()} />

      {related.length > 0 && (
        <section className="section" style={{ paddingBottom: 10 }}>
          <div className="section-head">
            <h2>Related in {cat.name}</h2>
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
