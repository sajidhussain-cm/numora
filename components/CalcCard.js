import Link from "next/link";
import { getCategory } from "../lib/calculators";
import CalcIcon from "./CalcIcon";

export default function CalcCard({ calc }) {
  const cat = getCategory(calc.category);
  return (
    <Link href={`/calculators/${calc.slug}`} className="calc-card">
      <span className="calc-icon">
        <CalcIcon slug={calc.slug} />
      </span>
      <span className="kicker">{cat?.name}</span>
      <h3>{calc.name}</h3>
      <p>{calc.short}</p>
      <span className="go">Open calculator →</span>
    </Link>
  );
}
