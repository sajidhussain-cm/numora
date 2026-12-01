export const dynamic = "force-dynamic";
import { getSettings } from "../../lib/settings";
import { CALCULATORS } from "../../lib/calculators";
import CalcSearch from "../../components/CalcSearch";

export const metadata = {
  title: "All Calculators",
  description:
    "Every Numora calculator in one index — money, dates and time, health, and study numbers, each with its formula and a worked example.",
  alternates: { canonical: "/calculators" },
};

export default async function CalculatorsIndex() {
  const settings = await getSettings();
  const enabled = CALCULATORS.filter(
    (c) => settings.calculators[c.slug]?.enabled !== false
  );
  return (
    <div className="wrap">
      <div className="crumbs">Home / Calculators</div>
      <div className="page-head">
        <h1>All calculators</h1>
        <p className="promise">
          {enabled.length} calculators, each with the working shown — the
          formula, a worked example, the mistakes to avoid, and straight
          answers to the usual questions.
        </p>
      </div>
      <CalcSearch calcs={enabled} />
    </div>
  );
}
