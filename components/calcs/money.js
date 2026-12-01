"use client";
import { useMemo, useState } from "react";
import {
  loanCalc, mortgageCalc, compoundCalc, savingsGoalCalc, salaryCalc,
  discountCalc, tipCalc, fmtMoney, fmtNum,
} from "../../lib/calcMath";
import { NumField, Seg, Readout, num } from "../Fields";

export function LoanCalc() {
  const [principal, setPrincipal] = useState("20000");
  const [rate, setRate] = useState("7.5");
  const [months, setMonths] = useState("48");
  const r = useMemo(
    () =>
      loanCalc({
        principal: Math.max(0, num(principal)),
        annualRatePct: Math.max(0, num(rate)),
        months: Math.min(600, Math.max(1, Math.round(num(months, 1)))),
      }),
    [principal, rate, months]
  );
  const firstRows = r.schedule.slice(0, 12);
  const restRows = r.schedule.slice(12);
  const table = (rows) => (
    <table className="data">
      <thead>
        <tr><th>Month</th><th>Payment</th><th>Principal</th><th>Interest</th><th>Balance</th></tr>
      </thead>
      <tbody>
        {rows.map((s) => (
          <tr key={s.month}>
            <td>{s.month}</td><td>{fmtNum(s.payment)}</td><td>{fmtNum(s.principal)}</td>
            <td>{fmtNum(s.interest)}</td><td>{fmtNum(s.balance)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
  return (
    <>
      <div className="instrument">
        <div className="demo-head"><h3>Your loan</h3><span>Updates live</span></div>
        <NumField label="Loan amount" value={principal} onChange={setPrincipal} min="0" />
        <NumField label="Yearly interest rate" suffix="%" value={rate} onChange={setRate} min="0" step="0.01" />
        <NumField label="Term" suffix="months" value={months} onChange={setMonths} min="1" step="1" />
        <h3 style={{ marginTop: 22, fontSize: 17 }}>Repayment schedule — first year</h3>
        <div className="table-scroll">{table(firstRows)}</div>
        {restRows.length > 0 && (
          <details className="more-rows">
            <summary>Show the remaining {restRows.length} months</summary>
            <div className="table-scroll">{table(restRows)}</div>
          </details>
        )}
      </div>
      <Readout
        title="Your payment"
        headline={fmtMoney(r.payment)}
        headlineLabel="per month, every month, until the loan is cleared"
        rows={[
          ["Total you will repay", fmtMoney(r.totalPaid)],
          ["Total interest", fmtMoney(r.totalInterest)],
          ["First payment: interest part", fmtMoney(r.schedule[0]?.interest || 0)],
          ["First payment: principal part", fmtMoney(r.schedule[0]?.principal || 0)],
        ]}
        note="Fixed rate, equal monthly payments, no fees. Early payments are mostly interest because the balance is at its largest."
      />
    </>
  );
}

export function MortgageCalc() {
  const [price, setPrice] = useState("375000");
  const [down, setDown] = useState("75000");
  const [rate, setRate] = useState("6");
  const [years, setYears] = useState("30");
  const [tax, setTax] = useState("1.1");
  const [ins, setIns] = useState("1800");
  const r = useMemo(
    () =>
      mortgageCalc({
        homePrice: Math.max(0, num(price)),
        downPayment: Math.min(num(price), Math.max(0, num(down))),
        annualRatePct: Math.max(0, num(rate)),
        years: Math.min(50, Math.max(1, Math.round(num(years, 1)))),
        taxRatePct: Math.max(0, num(tax)),
        insuranceYearly: Math.max(0, num(ins)),
        pmiRatePct: 0.5,
      }),
    [price, down, rate, years, tax, ins]
  );
  const downPct = num(price) > 0 ? (num(down) / num(price)) * 100 : 0;
  return (
    <>
      <div className="instrument">
        <div className="demo-head"><h3>Your mortgage</h3><span>Updates live</span></div>
        <NumField label="Home price" value={price} onChange={setPrice} min="0" />
        <NumField label="Down payment" hint={`${fmtNum(downPct, 1)}% of the price`} value={down} onChange={setDown} min="0" />
        <div className="field-row">
          <NumField label="Interest rate" suffix="%" value={rate} onChange={setRate} min="0" step="0.01" />
          <NumField label="Term" suffix="years" value={years} onChange={setYears} min="1" step="1" />
        </div>
        <div className="field-row">
          <NumField label="Property tax" suffix="% of price, per year" value={tax} onChange={setTax} min="0" step="0.01" />
          <NumField label="Home insurance" suffix="per year" value={ins} onChange={setIns} min="0" />
        </div>
        <p className="hint" style={{ color: "var(--ink-soft)", fontSize: 13.5 }}>
          PMI is estimated at 0.5% of the loan per year and only applies while the
          down payment is under 20%.
        </p>
      </div>
      <Readout
        title="True monthly cost"
        headline={fmtMoney(r.monthly)}
        headlineLabel="everything included — the figure to budget with"
        rows={[
          ["Loan amount", fmtMoney(r.loan)],
          ["Principal & interest", fmtMoney(r.pi)],
          ["Property tax", fmtMoney(r.taxMonthly)],
          ["Insurance", fmtMoney(r.insMonthly)],
          ["PMI", r.pmiMonthly > 0 ? fmtMoney(r.pmiMonthly) : "None — 20%+ down"],
          ["Total interest over the term", fmtMoney(r.totalInterest)],
        ]}
        note="Tax and insurance are collected monthly into escrow by most lenders. When the down payment reaches 20%, the PMI line disappears."
      />
    </>
  );
}

export function CompoundCalc() {
  const [principal, setPrincipal] = useState("10000");
  const [monthly, setMonthly] = useState("100");
  const [rate, setRate] = useState("5");
  const [years, setYears] = useState("10");
  const [freq, setFreq] = useState("12");
  const r = useMemo(
    () =>
      compoundCalc({
        principal: Math.max(0, num(principal)),
        monthlyContribution: Math.max(0, num(monthly)),
        annualRatePct: num(rate),
        years: Math.min(60, Math.max(1, Math.round(num(years, 1)))),
        compoundsPerYear: parseInt(freq, 10),
      }),
    [principal, monthly, rate, years, freq]
  );
  const maxBal = Math.max(...r.yearly.map((y) => y.balance), 1);
  return (
    <>
      <div className="instrument">
        <div className="demo-head"><h3>Your savings</h3><span>Updates live</span></div>
        <NumField label="Starting amount" value={principal} onChange={setPrincipal} min="0" />
        <NumField label="Monthly contribution" value={monthly} onChange={setMonthly} min="0" />
        <div className="field-row">
          <NumField label="Yearly return" suffix="%" value={rate} onChange={setRate} step="0.1" />
          <NumField label="For" suffix="years" value={years} onChange={setYears} min="1" step="1" />
        </div>
        <div className="field">
          <label>Compounding</label>
          <Seg
            ariaLabel="Compounding frequency"
            value={freq}
            onChange={setFreq}
            options={[
              { value: "1", label: "Yearly" },
              { value: "4", label: "Quarterly" },
              { value: "12", label: "Monthly" },
              { value: "365", label: "Daily" },
            ]}
          />
        </div>
        <h3 style={{ marginTop: 6, fontSize: 17 }}>Year by year</h3>
        <div className="table-scroll">
          <table className="data">
            <thead><tr><th>Year</th><th>Balance</th><th>You put in</th><th>Interest</th></tr></thead>
            <tbody>
              {r.yearly.map((y) => (
                <tr key={y.year}>
                  <td>{y.year}</td><td>{fmtNum(y.balance)}</td>
                  <td>{fmtNum(y.contributed)}</td><td>{fmtNum(y.interest)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <Readout
        title="Projected balance"
        headline={fmtMoney(r.futureValue)}
        headlineLabel={`after ${num(years, 0)} years at ${rate}%`}
        rows={[
          ["You will have put in", fmtMoney(r.totalContributed)],
          ["Interest does the rest", fmtMoney(r.interestEarned)],
        ]}
        note="A steady-rate projection, not a promise — real investment returns vary year to year."
      >
      </Readout>
      <div style={{ gridColumn: "1 / -1" }}>
        <div className="readout" style={{ position: "static" }}>
          <h2>Growth curve — balance by year</h2>
          <div className="bars" aria-hidden="true">
            {r.yearly.map((y) => (
              <div
                key={y.year}
                className="bar"
                style={{ height: `${Math.max(2, (y.balance / maxBal) * 100)}%` }}
                data-tip={`Year ${y.year}: ${fmtMoney(y.balance)}`}
              />
            ))}
          </div>
          <p className="note">Hover a bar for its year-end balance. Notice the curve bending upward — that bend is compounding.</p>
        </div>
      </div>
    </>
  );
}

export function SavingsGoalCalc() {
  const [target, setTarget] = useState("100000");
  const [initial, setInitial] = useState("0");
  const [rate, setRate] = useState("6");
  const [years, setYears] = useState("5");
  const r = useMemo(
    () =>
      savingsGoalCalc({
        target: Math.max(0, num(target)),
        initial: Math.max(0, num(initial)),
        annualRatePct: Math.max(0, num(rate)),
        years: Math.min(50, Math.max(1, num(years, 1))),
      }),
    [target, initial, rate, years]
  );
  return (
    <>
      <div className="instrument">
        <div className="demo-head"><h3>Your goal</h3><span>Updates live</span></div>
        <NumField label="Your target" value={target} onChange={setTarget} min="0" />
        <NumField label="Already saved" value={initial} onChange={setInitial} min="0" />
        <div className="field-row">
          <NumField label="Savings account rate" suffix="%" value={rate} onChange={setRate} min="0" step="0.1" />
          <NumField label="Time to save" suffix="years" value={years} onChange={setYears} min="1" step="0.5" />
        </div>
      </div>
      <Readout
        title="Save this much"
        headline={fmtMoney(r.monthly)}
        headlineLabel="every month, starting now"
        rows={[
          ["Your deposits will total", fmtMoney(r.totalDeposits)],
          ["Interest contributes", fmtMoney(Math.max(0, r.interestEarned))],
          ["Your existing savings grow to", fmtMoney(r.projectedInitial)],
        ]}
        note="If the monthly figure is out of reach, extend the deadline — time is the cheapest lever, because interest helps more every month."
      />
    </>
  );
}

export function SalaryCalc() {
  const [amount, setAmount] = useState("25");
  const [per, setPer] = useState("hour");
  const [hours, setHours] = useState("40");
  const r = useMemo(
    () =>
      salaryCalc({
        amount: Math.max(0, num(amount)),
        per,
        hoursPerWeek: Math.min(100, Math.max(1, num(hours, 40))),
      }),
    [amount, per, hours]
  );
  return (
    <>
      <div className="instrument">
        <div className="demo-head"><h3>Your pay</h3><span>Updates live</span></div>
        <div className="field">
          <label>I know the pay as</label>
          <Seg
            ariaLabel="Pay period"
            value={per}
            onChange={setPer}
            options={[
              { value: "hour", label: "Hourly" },
              { value: "week", label: "Weekly" },
              { value: "month", label: "Monthly" },
              { value: "year", label: "Yearly" },
            ]}
          />
        </div>
        <NumField label="Amount" value={amount} onChange={setAmount} min="0" />
        <NumField label="Hours per week" value={hours} onChange={setHours} min="1" step="0.5" />
      </div>
      <Readout
        title="The same pay, every way"
        headline={fmtMoney(r.yearly)}
        headlineLabel="per year, before tax"
        rows={[
          ["Hourly", fmtMoney(r.hourly)],
          ["Daily (5-day week)", fmtMoney(r.daily)],
          ["Weekly", fmtMoney(r.weekly)],
          ["Monthly", fmtMoney(r.monthly)],
        ]}
        note="Monthly is the yearly figure ÷ 12 — about 4.33 weeks of pay, not 4. All figures are gross, before tax and deductions."
      />
    </>
  );
}

export function DiscountCalc() {
  const [price, setPrice] = useState("250");
  const [off, setOff] = useState("20");
  const [extra, setExtra] = useState("10");
  const [tax, setTax] = useState("0");
  const r = useMemo(
    () =>
      discountCalc({
        price: Math.max(0, num(price)),
        offPct: Math.min(100, Math.max(0, num(off))),
        extraOffPct: Math.min(100, Math.max(0, num(extra))),
        taxPct: Math.max(0, num(tax)),
      }),
    [price, off, extra, tax]
  );
  return (
    <>
      <div className="instrument">
        <div className="demo-head"><h3>Your discount</h3><span>Updates live</span></div>
        <NumField label="Original price" value={price} onChange={setPrice} min="0" />
        <div className="field-row">
          <NumField label="Discount" suffix="% off" value={off} onChange={setOff} min="0" max="100" />
          <NumField label="Extra discount" suffix="% off, applied after" value={extra} onChange={setExtra} min="0" max="100" />
        </div>
        <NumField label="Sales tax" suffix="% (optional)" value={tax} onChange={setTax} min="0" step="0.1" />
        <label style={{ fontWeight: 600, fontSize: 14.5, display: "block", marginBottom: 6 }}>
          Discount strength — {fmtNum(num(off), 0)}% off
        </label>
        <input type="range" min="0" max="90" step="1" value={num(off)} onChange={(e) => setOff(e.target.value)} aria-label="Discount percent slider" />
      </div>
      <Readout
        title="You actually pay"
        headline={fmtMoney(num(tax) > 0 ? r.totalWithTax : r.finalPrice)}
        headlineLabel={num(tax) > 0 ? "including tax on the discounted price" : "at the till, before tax"}
        rows={[
          ["After the first discount", fmtMoney(r.afterFirst)],
          ["Final sale price", fmtMoney(r.finalPrice)],
          ["You save", fmtMoney(r.saved)],
          ["True total discount", fmtNum(r.savedPct, 1) + "%"],
          ...(num(tax) > 0 ? [["Tax added", fmtMoney(r.tax)]] : []),
        ]}
        note="Stacked discounts multiply, they don't add: 20% + an extra 10% is a 28% saving, not 30%."
      />
    </>
  );
}

export function TipCalc() {
  const [bill, setBill] = useState("100");
  const [tipPct, setTipPct] = useState("15");
  const [people, setPeople] = useState("4");
  const r = useMemo(
    () =>
      tipCalc({
        bill: Math.max(0, num(bill)),
        tipPct: Math.max(0, num(tipPct)),
        people: Math.min(100, Math.max(1, Math.round(num(people, 1)))),
      }),
    [bill, tipPct, people]
  );
  return (
    <>
      <div className="instrument">
        <div className="demo-head"><h3>Your bill</h3><span>Updates live</span></div>
        <NumField label="Bill total" hint="before tip" value={bill} onChange={setBill} min="0" />
        <div className="field">
          <label>Tip</label>
          <Seg
            ariaLabel="Tip percentage presets"
            value={["10", "15", "18", "20"].includes(tipPct) ? tipPct : "custom"}
            onChange={(v) => v !== "custom" && setTipPct(v)}
            options={[
              { value: "10", label: "10%" },
              { value: "15", label: "15%" },
              { value: "18", label: "18%" },
              { value: "20", label: "20%" },
              { value: "custom", label: "Custom" },
            ]}
          />
        </div>
        <NumField label="Tip percentage" suffix="%" value={tipPct} onChange={setTipPct} min="0" step="0.5" />
        <NumField label="People splitting" value={people} onChange={setPeople} min="1" step="1" />
      </div>
      <Readout
        title="Each person pays"
        headline={fmtMoney(r.perPerson)}
        headlineLabel={num(people, 1) > 1 ? `split ${num(people, 1)} ways, tip included` : "just you — total including tip"}
        rows={[
          ["Tip", fmtMoney(r.tip)],
          ["Bill + tip", fmtMoney(r.total)],
          ["Tip per person", fmtMoney(r.tipPerPerson)],
        ]}
        note="Splitting after the tip keeps it fair — everyone shares the tip in the same proportion as the bill."
      />
    </>
  );
}
