"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { loanCalc, fmtMoney } from "../lib/calcMath";
import { NumField, num } from "./Fields";

// The hero's working demo: a real loan calculation, live as you type —
// the site's promise ("the working shown") demonstrated in ten seconds.
export default function HomeDemo() {
  const [amount, setAmount] = useState("20000");
  const [rate, setRate] = useState("7.5");
  const [months, setMonths] = useState("48");
  const r = useMemo(
    () =>
      loanCalc({
        principal: Math.max(0, num(amount)),
        annualRatePct: Math.max(0, num(rate)),
        months: Math.min(600, Math.max(1, Math.round(num(months, 1)))),
      }),
    [amount, rate, months]
  );
  return (
    <div className="demo-card">
      <div className="demo-head">
        <h3>Try one — a loan, live</h3>
        <span>Live demo</span>
      </div>
      <div className="demo-body">
        <NumField label="Borrowing" value={amount} onChange={setAmount} min="0" />
        <div className="field-row">
          <NumField label="Rate %" value={rate} onChange={setRate} min="0" step="0.1" />
          <NumField label="Months" value={months} onChange={setMonths} min="1" step="1" />
        </div>
        <div className="demo-readout">
          <span className="big">{fmtMoney(r.payment)} / month</span>
          <span className="small">
            Total interest {fmtMoney(r.totalInterest)} — the number loan ads
            don&apos;t lead with.{" "}
            <Link href="/calculators/loan-calculator">
              Full calculator + schedule →
            </Link>
          </span>
        </div>
      </div>
    </div>
  );
}
