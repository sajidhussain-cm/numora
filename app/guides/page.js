import { GUIDES } from "../../lib/guides";
import { getCalculator } from "../../lib/calculators";
import GuideCard from "../../components/GuideCard";
import CalcCard from "../../components/CalcCard";

export const metadata = {
  title: "Guides",
  description:
    "Numora's long-form guides — compound interest, BMI and GPA explained with real numbers and the working shown.",
  alternates: { canonical: "/guides" },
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
          <GuideCard key={g.slug} guide={g} />
        ))}
      </div>
      <section className="section">
        <div className="section-head">
          <h2>Most used calculators</h2>
          <div className="rule" />
        </div>
        <p className="section-sub">
          The tools these guides point at — the ones readers open first.
        </p>
        <div className="grid grid-4">
          {["loan-calculator", "bmi-calculator", "gpa-calculator", "percentage-calculator"]
            .map((s) => getCalculator(s))
            .filter(Boolean)
            .map((c) => (
              <CalcCard key={c.slug} calc={c} />
            ))}
        </div>
      </section>
    </div>
  );
}
