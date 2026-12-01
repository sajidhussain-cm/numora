// ── Numora calculation engine ──────────────────────────────────────────────
// Pure functions only — no DOM, no React — so the exact code that powers the
// site is also what tests/run-tests.mjs verifies against known values.
// Every calculator on the site is a thin form over one of these functions.

// ── Formatting ─────────────────────────────────────────────────────────────
export function fmtNum(n, digits = 2) {
  if (!Number.isFinite(n)) return "—";
  return n.toLocaleString("en-US", {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  });
}

export function fmtInt(n) {
  if (!Number.isFinite(n)) return "—";
  return Math.round(n).toLocaleString("en-US");
}

export function fmtMoney(n, symbol = "$") {
  if (!Number.isFinite(n)) return "—";
  return symbol + fmtNum(n, 2);
}

const round2 = (n) => Math.round(n * 100) / 100;

// ── Money ──────────────────────────────────────────────────────────────────

/** Fixed-rate loan: monthly payment + full amortisation schedule. */
export function loanCalc({ principal, annualRatePct, months }) {
  const r = annualRatePct / 100 / 12;
  const payment =
    r === 0 ? principal / months : (principal * r) / (1 - Math.pow(1 + r, -months));
  const schedule = [];
  let balance = principal;
  for (let m = 1; m <= months; m++) {
    const interest = balance * r;
    const princ = payment - interest;
    balance = Math.max(0, balance - princ);
    schedule.push({
      month: m,
      payment: round2(payment),
      principal: round2(princ),
      interest: round2(interest),
      balance: round2(balance),
    });
  }
  return {
    payment: round2(payment),
    totalPaid: round2(payment * months),
    totalInterest: round2(payment * months - principal),
    schedule,
  };
}

/** Mortgage: principal & interest plus monthly tax / insurance / PMI lines. */
export function mortgageCalc({
  homePrice,
  downPayment,
  annualRatePct,
  years,
  taxRatePct = 0, // yearly property tax, % of home price
  insuranceYearly = 0, // home insurance per year
  pmiRatePct = 0, // yearly PMI, % of the loan, while equity < 20%
}) {
  const loan = Math.max(0, homePrice - downPayment);
  const base = loanCalc({ principal: loan, annualRatePct, months: years * 12 });
  const taxMonthly = (homePrice * (taxRatePct / 100)) / 12;
  const insMonthly = insuranceYearly / 12;
  const pmiMonthly = downPayment / homePrice < 0.2 ? (loan * (pmiRatePct / 100)) / 12 : 0;
  return {
    loan,
    pi: base.payment,
    taxMonthly: round2(taxMonthly),
    insMonthly: round2(insMonthly),
    pmiMonthly: round2(pmiMonthly),
    monthly: round2(base.payment + taxMonthly + insMonthly + pmiMonthly),
    totalInterest: base.totalInterest,
    schedule: base.schedule,
  };
}

/** Compound growth with a regular monthly contribution. */
export function compoundCalc({
  principal,
  monthlyContribution = 0,
  annualRatePct,
  years,
  compoundsPerYear = 12,
}) {
  const r = annualRatePct / 100 / compoundsPerYear;
  const n = compoundsPerYear * years;
  const growth = Math.pow(1 + r, n);
  const fvPrincipal = principal * growth;
  // Contributions are monthly; convert to per-period deposits.
  const perPeriod = (monthlyContribution * 12) / compoundsPerYear;
  const fvContrib = r === 0 ? perPeriod * n : perPeriod * ((growth - 1) / r);
  const yearly = [];
  for (let y = 1; y <= years; y++) {
    const nn = compoundsPerYear * y;
    const g = Math.pow(1 + r, nn);
    const bal =
      principal * g + (r === 0 ? perPeriod * nn : perPeriod * ((g - 1) / r));
    const contributed = principal + monthlyContribution * 12 * y;
    yearly.push({
      year: y,
      balance: round2(bal),
      contributed: round2(contributed),
      interest: round2(bal - contributed),
    });
  }
  const totalContributed = principal + monthlyContribution * 12 * years;
  return {
    futureValue: round2(fvPrincipal + fvContrib),
    totalContributed: round2(totalContributed),
    interestEarned: round2(fvPrincipal + fvContrib - totalContributed),
    yearly,
  };
}

/** Monthly deposit needed to reach a savings target. */
export function savingsGoalCalc({ target, initial = 0, annualRatePct, years }) {
  const r = annualRatePct / 100 / 12;
  const n = years * 12;
  const grownInitial = initial * Math.pow(1 + r, n);
  const remaining = Math.max(0, target - grownInitial);
  const monthly =
    remaining === 0 ? 0 : r === 0 ? remaining / n : (remaining * r) / (Math.pow(1 + r, n) - 1);
  return {
    monthly: round2(monthly),
    totalDeposits: round2(monthly * n),
    projectedInitial: round2(grownInitial),
    interestEarned: round2(target - initial - monthly * n),
  };
}

/** Convert a wage between hour / week / month / year. */
export function salaryCalc({ amount, per, hoursPerWeek = 40, weeksPerYear = 52 }) {
  let hourly;
  if (per === "hour") hourly = amount;
  else if (per === "week") hourly = amount / hoursPerWeek;
  else if (per === "month") hourly = (amount * 12) / (hoursPerWeek * weeksPerYear);
  else hourly = amount / (hoursPerWeek * weeksPerYear); // year
  return {
    hourly: round2(hourly),
    daily: round2(hourly * (hoursPerWeek / 5)),
    weekly: round2(hourly * hoursPerWeek),
    monthly: round2((hourly * hoursPerWeek * weeksPerYear) / 12),
    yearly: round2(hourly * hoursPerWeek * weeksPerYear),
  };
}

// ── Everyday maths ─────────────────────────────────────────────────────────

export function percentOf(pct, num) {
  return (pct / 100) * num;
}
export function whatPercent(part, whole) {
  return whole === 0 ? NaN : (part / whole) * 100;
}
export function percentChange(from, to) {
  return from === 0 ? NaN : ((to - from) / from) * 100;
}

/** Stacked discounts, then optional sales tax on the discounted price. */
export function discountCalc({ price, offPct, extraOffPct = 0, taxPct = 0 }) {
  const afterFirst = price * (1 - offPct / 100);
  const afterSecond = afterFirst * (1 - extraOffPct / 100);
  const tax = afterSecond * (taxPct / 100);
  return {
    afterFirst: round2(afterFirst),
    finalPrice: round2(afterSecond),
    saved: round2(price - afterSecond),
    savedPct: price === 0 ? 0 : round2(((price - afterSecond) / price) * 100),
    tax: round2(tax),
    totalWithTax: round2(afterSecond + tax),
  };
}

export function tipCalc({ bill, tipPct, people = 1 }) {
  const tip = bill * (tipPct / 100);
  const total = bill + tip;
  return {
    tip: round2(tip),
    total: round2(total),
    perPerson: round2(total / people),
    tipPerPerson: round2(tip / people),
  };
}

// ── Dates ──────────────────────────────────────────────────────────────────

const DAY = 86400000;
const parseISO = (iso) => {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d));
};
const daysInMonth = (y, m0) => new Date(Date.UTC(y, m0 + 1, 0)).getUTCDate();

/** Calendar difference as years + months + days (the way people state ages). */
export function ymdDiff(fromISO, toISO) {
  const a = parseISO(fromISO);
  const b = parseISO(toISO);
  if (b < a) return null;
  let years = b.getUTCFullYear() - a.getUTCFullYear();
  let months = b.getUTCMonth() - a.getUTCMonth();
  let days = b.getUTCDate() - a.getUTCDate();
  if (days < 0) {
    months -= 1;
    const prevMonth = b.getUTCMonth() === 0 ? 11 : b.getUTCMonth() - 1;
    const prevYear = b.getUTCMonth() === 0 ? b.getUTCFullYear() - 1 : b.getUTCFullYear();
    days += daysInMonth(prevYear, prevMonth);
  }
  if (months < 0) {
    years -= 1;
    months += 12;
  }
  return { years, months, days };
}

export function ageCalc({ dob, asOf }) {
  const diff = ymdDiff(dob, asOf);
  if (!diff) return null;
  const a = parseISO(dob);
  const b = parseISO(asOf);
  const totalDays = Math.round((b - a) / DAY);
  // Next birthday (Feb 29 birthdays are observed on Mar 1 in common years).
  const birthMonth = a.getUTCMonth();
  const mk = (year) => {
    if (birthMonth === 1 && a.getUTCDate() === 29 && daysInMonth(year, 1) === 28)
      return new Date(Date.UTC(year, 2, 1));
    return new Date(Date.UTC(year, birthMonth, a.getUTCDate()));
  };
  let next = mk(b.getUTCFullYear());
  if (next <= b) next = mk(b.getUTCFullYear() + 1);
  return {
    ...diff,
    totalDays,
    totalWeeks: Math.floor(totalDays / 7),
    totalMonths: diff.years * 12 + diff.months,
    bornWeekday: a.toLocaleDateString("en-US", { weekday: "long", timeZone: "UTC" }),
    nextBirthday: next.toISOString().slice(0, 10),
    daysToBirthday: Math.round((next - b) / DAY),
    turningAge: next.getUTCFullYear() - a.getUTCFullYear(),
  };
}

export function daysBetweenCalc({ from, to, countWeekdaysOnly = false }) {  const a = parseISO(from);
  const b = parseISO(to);
  if (b < a) return null;
  const totalDays = Math.round((b - a) / DAY);
  // Weekdays: full weeks contribute 5 each; walk the remainder (≤ 6 days).
  let weekdays = Math.floor(totalDays / 7) * 5;
  let cursor = new Date(a.getTime() + Math.floor(totalDays / 7) * 7 * DAY);
  while (cursor < b) {
    const dow = cursor.getUTCDay();
    if (dow !== 0 && dow !== 6) weekdays += 1;
    cursor = new Date(cursor.getTime() + DAY);
  }
  return {
    totalDays,
    weeks: Math.floor(totalDays / 7),
    remainderDays: totalDays % 7,
    weekdays,
    weekendDays: totalDays - weekdays,
    breakdown: ymdDiff(from, to),
  };
}

// ── Health ─────────────────────────────────────────────────────────────────

/** Add (or subtract) a number of days to a date. */
export function dateAddCalc({ from, days }) {
  const a = parseISO(from);
  const result = new Date(a.getTime() + days * DAY);
  return {
    result: result.toISOString().slice(0, 10),
    weekday: result.toLocaleDateString("en-US", { weekday: "long", timeZone: "UTC" }),
  };
}

export function bmiCalc({ weightKg, heightCm }) {
  const m = heightCm / 100;
  const value = weightKg / (m * m);
  const category =
    value < 18.5 ? "Underweight" : value < 25 ? "Healthy weight" : value < 30 ? "Overweight" : "Obese";
  return {
    value: round2(value),
    category,
    healthyMin: round2(18.5 * m * m),
    healthyMax: round2(24.9 * m * m),
  };
}

export function calorieCalc({ sex, age, weightKg, heightCm, activity }) {
  // Mifflin–St Jeor BMR, then standard activity multipliers.
  const bmr = 10 * weightKg + 6.25 * heightCm - 5 * age + (sex === "male" ? 5 : -161);
  const tdee = bmr * activity;
  return {
    bmr: Math.round(bmr),
    tdee: Math.round(tdee),
    lose: Math.round(tdee - 500),
    gain: Math.round(tdee + 500),
  };
}

/** US Navy circumference method. Measurements are converted to inches inside. */
export function bodyFatCalc({ sex, heightCm, neckCm, waistCm, hipCm = 0 }) {
  const toIn = (cm) => cm / 2.54;
  const height = toIn(heightCm);
  const log10 = Math.log10;
  let pct;
  if (sex === "male") {
    pct = 86.01 * log10(toIn(waistCm) - toIn(neckCm)) - 70.041 * log10(height) + 36.76;
  } else {
    pct =
      163.205 * log10(toIn(waistCm) + toIn(hipCm) - toIn(neckCm)) -
      97.684 * log10(height) -
      78.387;
  }
  const category =
    sex === "male"
      ? pct < 6 ? "Essential fat" : pct < 14 ? "Athletic" : pct < 18 ? "Fit" : pct < 25 ? "Average" : "Obese range"
      : pct < 14 ? "Essential fat" : pct < 21 ? "Athletic" : pct < 25 ? "Fit" : pct < 32 ? "Average" : "Obese range";
  return { value: round2(pct), category };
}

// ── Grades ─────────────────────────────────────────────────────────────────

export const GRADE_POINTS = {
  "A+": 4.0, A: 4.0, "A-": 3.7,
  "B+": 3.3, B: 3.0, "B-": 2.7,
  "C+": 2.3, C: 2.0, "C-": 1.7,
  "D+": 1.3, D: 1.0, "D-": 0.7,
  F: 0.0,
};

export function gpaCalc(courses) {
  let points = 0;
  let credits = 0;
  for (const c of courses) {
    if (!c.credits || c.credits <= 0) continue;
    points += GRADE_POINTS[c.grade] * c.credits;
    credits += c.credits;
  }
  return {
    gpa: credits === 0 ? 0 : round2(points / credits),
    totalCredits: credits,
    qualityPoints: round2(points),
  };
}

export function weightedGradeCalc(items) {
  let earned = 0;
  let weightUsed = 0;
  for (const it of items) {
    if (it.weight <= 0) continue;
    earned += (it.score / 100) * it.weight;
    weightUsed += it.weight;
  }
  return {
    earnedPctOfTotal: round2(earned),
    weightUsed,
    currentAverage: weightUsed === 0 ? 0 : round2((earned / weightUsed) * 100),
  };
}

/** Score needed on the remaining final to hit a target course grade. */
export function finalGradeCalc({ currentPct, completedWeightPct, targetPct }) {
  const remaining = 100 - completedWeightPct;
  const banked = (currentPct / 100) * completedWeightPct;
  const needed = remaining === 0 ? NaN : ((targetPct - banked) / remaining) * 100;
  return {
    needed: round2(needed),
    banked: round2(banked),
    remainingWeight: remaining,
    status: needed <= 0 ? "secured" : needed > 100 ? "unreachable" : "possible",
    maxPossible: round2(banked + remaining),
  };
}

// ── Unit helpers (imperial ↔ metric for the health forms) ──────────────────
export const lbToKg = (lb) => lb * 0.45359237;
export const kgToLb = (kg) => kg / 0.45359237;
export const ftInToCm = (ft, inch) => (ft * 12 + inch) * 2.54;
export const cmToFtIn = (cm) => {
  const totalIn = cm / 2.54;
  return { ft: Math.floor(totalIn / 12), inch: round2(totalIn % 12) };
};
