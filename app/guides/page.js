import { GUIDES } from "../../lib/guides";
import GuideCard from "../../components/GuideCard";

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
          <GuideCard key={g.slug} guide={g} />
        ))}
      </div>
    </div>
  );
}
