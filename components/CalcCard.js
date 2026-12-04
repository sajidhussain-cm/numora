import Link from "next/link";
import CalcIcon from "./CalcIcon";

// Playbook sticker card: tinted icon chip, name, one-line promise, and the
// worked-example result from the calculator's own guide as the bottom
// chip — the same anatomy as the approved design's cards, everywhere
// cards appear (homepage shelf, explorer, index, category, related).
const TINTS = {
  money: "f-sun",
  "dates-time": "f-sky",
  health: "f-mint",
  "study-numbers": "f-grape",
};

export default function CalcCard({ calc }) {
  const tint = TINTS[calc.category] || "f-sky";
  const example = calc.guide?.example?.result;
  return (
    <Link href={`/calculators/${calc.slug}`} className="calc-card">
      <span className={`calc-icon ${tint}`}>
        <CalcIcon slug={calc.slug} size={28} />
      </span>
      <h3>{calc.name}</h3>
      <p>{calc.short}</p>
      {example ? (
        <span className="ex" data-countup>
          {example}
        </span>
      ) : null}
    </Link>
  );
}
