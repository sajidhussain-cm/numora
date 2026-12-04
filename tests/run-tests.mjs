// Numora test suite — verifies the calculation engine against independently
// known values, and checks that every calculator carries a real guide
// (the content layer is a feature; it is tested like one).
// Run: npm test
import {
  loanCalc, mortgageCalc, compoundCalc, savingsGoalCalc, salaryCalc,
  percentOf, whatPercent, percentChange, discountCalc, tipCalc,
  ageCalc, daysBetweenCalc, dateAddCalc, bmiCalc, calorieCalc, bodyFatCalc,
  gpaCalc, weightedGradeCalc, finalGradeCalc,
} from "../lib/calcMath.js";
import { CALCULATORS, CATEGORIES, POPULAR_SLUGS, CATEGORY_IMAGES } from "../lib/calculators.js";
import { GUIDES } from "../lib/guides.js";
import { existsSync, readFileSync } from "fs";
import path from "path";
import { fileURLToPath } from "url";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
function expectFile(name, rel) {
  if (existsSync(path.join(ROOT, rel))) pass++;
  else { fail++; failures.push(`${name}: missing file ${rel}`); }
}
function expectText(name, rel, needle) {
  const body = readFileSync(path.join(ROOT, rel), "utf8");
  if (body.includes(needle)) pass++;
  else { fail++; failures.push(`${name}: ${rel} does not contain ${needle}`); }
}

let pass = 0, fail = 0;
const failures = [];
function check(name, actual, expected, tol = 0.011) {
  const ok =
    typeof expected === "number"
      ? Math.abs(actual - expected) <= tol
      : actual === expected;
  if (ok) pass++;
  else { fail++; failures.push(`${name}: got ${actual}, expected ${expected}`); }
}

// ── Money ────────────────────────────────────────────────────────────────
// ₹/$100,000 at 10% for 12 months — the textbook EMI is 8,791.59.
check("loan payment", loanCalc({ principal: 100000, annualRatePct: 10, months: 12 }).payment, 8791.59);
check("loan zero rate", loanCalc({ principal: 12000, annualRatePct: 0, months: 12 }).payment, 1000);
const sched = loanCalc({ principal: 5000, annualRatePct: 6, months: 6 }).schedule;
check("loan schedule ends at zero", sched[sched.length - 1].balance, 0);
check("loan schedule length", sched.length, 6);

// $300k loan at 6% for 30 years — the standard P&I figure is 1,798.65.
const mtg = mortgageCalc({ homePrice: 375000, downPayment: 75000, annualRatePct: 6, years: 30, taxRatePct: 1.1, insuranceYearly: 1800 });
check("mortgage loan amount", mtg.loan, 300000);
check("mortgage P&I", mtg.pi, 1798.65);
check("mortgage tax monthly", mtg.taxMonthly, 343.75);
check("mortgage insurance monthly", mtg.insMonthly, 150);
check("mortgage no PMI at 20% down", mtg.pmiMonthly, 0);

// $10,000 at 5% for 10 years, compounded yearly → 16,288.95.
check("compound lump", compoundCalc({ principal: 10000, annualRatePct: 5, years: 10, compoundsPerYear: 1 }).futureValue, 16288.95);
// $100/mo at 5% (monthly compounding) for 10 years → ≈ 15,528.23 of deposits+growth alone.
check("compound contributions", compoundCalc({ principal: 0, monthlyContribution: 100, annualRatePct: 5, years: 10 }).futureValue, 15528.23, 1.5);
check("compound yearly rows", compoundCalc({ principal: 1000, annualRatePct: 5, years: 3 }).yearly.length, 3);

// Save $100,000 in 5 years at 6% → ≈ $1,433.27/mo.
check("savings goal monthly", savingsGoalCalc({ target: 100000, annualRatePct: 6, years: 5 }).monthly, 1433.27, 1.0);
check("savings goal zero rate", savingsGoalCalc({ target: 12000, annualRatePct: 0, years: 1 }).monthly, 1000);

// $25/hr, 40 h/week → $52,000/year.
const sal = salaryCalc({ amount: 25, per: "hour", hoursPerWeek: 40 });
check("salary yearly", sal.yearly, 52000);
check("salary monthly", sal.monthly, 4333.33);
check("salary reverse", salaryCalc({ amount: 52000, per: "year", hoursPerWeek: 40 }).hourly, 25);

// ── Everyday ─────────────────────────────────────────────────────────────
check("percent of", percentOf(20, 150), 30);
check("what percent", whatPercent(45, 180), 25);
check("percent change up", percentChange(80, 100), 25);
check("percent change down", percentChange(100, 80), -20);
const disc = discountCalc({ price: 250, offPct: 20, extraOffPct: 10, taxPct: 0 });
check("discount stacked final", disc.finalPrice, 180);
check("discount saved", disc.saved, 70);
check("tip total", tipCalc({ bill: 100, tipPct: 15, people: 1 }).total, 115);
check("tip per person", tipCalc({ bill: 100, tipPct: 15, people: 4 }).perPerson, 28.75);

// ── Dates ────────────────────────────────────────────────────────────────
const age = ageCalc({ dob: "1990-06-15", asOf: "2026-12-01" });
check("age years", age.years, 36);
check("age months", age.months, 5);
check("age days", age.days, 16);
check("age born weekday", age.bornWeekday, "Friday"); // 15 Jun 1990 was a Friday
check("age next birthday", age.nextBirthday, "2027-06-15");
check("age turning", age.turningAge, 37);
const leapAge = ageCalc({ dob: "2000-02-29", asOf: "2026-12-01" });
check("leap age years", leapAge.years, 26);
check("leap next birthday (common year → Mar 1)", leapAge.nextBirthday, "2027-03-01");
const span = daysBetweenCalc({ from: "2026-01-01", to: "2026-12-31" });
check("days between", span.totalDays, 364);
check("days between weeks", span.weekdays + span.weekendDays, 364);
check("weekdays 2026 (Jan 1 Thu → Dec 31 Thu)", span.weekdays, 260);
check("days reversed is null", daysBetweenCalc({ from: "2026-12-31", to: "2026-01-01" }), null);
const added = dateAddCalc({ from: "2026-01-01", days: 90 });
check("date add 90 days", added.result, "2026-04-01");
check("date add weekday", added.weekday, "Wednesday");
check("date subtract", dateAddCalc({ from: "2026-04-01", days: -90 }).result, "2026-01-01");

// ── Health ───────────────────────────────────────────────────────────────
const bmi = bmiCalc({ weightKg: 70, heightCm: 175 });
check("bmi value", bmi.value, 22.86);
check("bmi category", bmi.category, "Healthy weight");
const cal = calorieCalc({ sex: "male", age: 30, weightKg: 70, heightCm: 175, activity: 1.2 });
check("bmr male", cal.bmr, 1649);
check("tdee sedentary", cal.tdee, 1979);
check("body fat male", bodyFatCalc({ sex: "male", heightCm: 175, neckCm: 38, waistCm: 85 }).value, 17.0, 0.35);

// ── Grades ───────────────────────────────────────────────────────────────
check("gpa", gpaCalc([{ credits: 4, grade: "A" }, { credits: 3, grade: "B" }]).gpa, 3.57);
check("weighted grade avg", weightedGradeCalc([{ score: 80, weight: 40 }, { score: 90, weight: 60 }]).currentAverage, 86);
const fin = finalGradeCalc({ currentPct: 88, completedWeightPct: 70, targetPct: 85 });
check("final needed", fin.needed, 78);
check("final status", fin.status, "possible");
check("final unreachable", finalGradeCalc({ currentPct: 82, completedWeightPct: 70, targetPct: 90 }).status, "unreachable");
check("final secured", finalGradeCalc({ currentPct: 98, completedWeightPct: 90, targetPct: 85 }).status, "secured");

// ── Content layer (guides are a feature — test them) ────────────────────
check("calculator count", CALCULATORS.length, 17);
const slugs = new Set();
for (const c of CALCULATORS) {
  if (slugs.has(c.slug)) { fail++; failures.push(`duplicate slug ${c.slug}`); }
  slugs.add(c.slug);
  const words = JSON.stringify(c.guide).split(/\s+/).length;
  if (words < 380) { fail++; failures.push(`${c.slug}: guide too thin (${words} words)`); }
  else pass++;
  if (!c.guide.faqs || c.guide.faqs.length < 3) { fail++; failures.push(`${c.slug}: needs 3+ FAQs`); }
  else pass++;
  if (!c.guide.example || !c.guide.formula) { fail++; failures.push(`${c.slug}: missing formula/example`); }
  else pass++;
}
check("standalone guides", GUIDES.length, 3);
for (const g of GUIDES) {
  const words = JSON.stringify(g).split(/\s+/).length;
  if (words < 700) { fail++; failures.push(`guide ${g.slug}: too thin (${words} words)`); }
  else pass++;
}

// ── Playbook redesign (2026-12-04) + features ───────────────────────────
// Popular list: every slug real, no duplicates, a sensible size.
check("popular list size", POPULAR_SLUGS.length, 8);
{
  const seen = new Set();
  for (const s of POPULAR_SLUGS) {
    if (!slugs.has(s)) { fail++; failures.push(`popular slug not a calculator: ${s}`); }
    else if (seen.has(s)) { fail++; failures.push(`popular slug duplicated: ${s}`); }
    else pass++;
    seen.add(s);
  }
}
// Category photography: every category has an image and the file exists.
for (const cat of CATEGORIES) {
  const img = CATEGORY_IMAGES[cat.slug];
  if (!img) { fail++; failures.push(`category ${cat.slug}: no image`); continue; }
  expectFile(`category image ${cat.slug}`, "public" + img.src);
}
expectFile("hero image", "public/images/hero-desk.jpg");
expectFile("og image", "public/og-image.png");
// Identity: the new palette + fonts are wired, the retired ones gone.
expectText("playbook sky token", "app/globals.css", "#eaf4ff");
expectText("playbook sun token", "app/globals.css", "#ffc93c");
expectText("playbook ink token", "app/globals.css", "#173a5e");
expectText("display font wired", "app/layout.js", "Fredoka");
expectText("body font wired", "app/layout.js", "Nunito_Sans");
{
  const css = readFileSync(path.join(ROOT, "app/globals.css"), "utf8").toLowerCase();
  const layout = readFileSync(path.join(ROOT, "app/layout.js"), "utf8").toLowerCase();
  for (const retired of ["#0b3556", "#0b65a0", "libre_franklin", "ibm_plex_sans", "#0a0f1e", "#f6a21e", "bricolage_grotesque", "manrope"]) {
    if (css.includes(retired) || layout.includes(retired)) {
      fail++; failures.push(`retired design token still present: ${retired}`);
    } else pass++;
  }
}
// New brand mark in the favicon source (navy calculator on a sunny disc).
expectText("favicon mark sun", "app/icon.svg", "#FFC93C");
expectText("favicon mark navy", "app/icon.svg", "#173A5E");
// Playbook feature wiring: dark-mode toggle + homepage explorer.
expectFile("theme toggle component", "components/ThemeToggle.js");
expectFile("explorer component", "components/Explorer.js");
expectFile("hero scene component", "components/HeroScene.js");
// Feature wiring: hero search, recently-used, copy-result, branded 404.
expectFile("hero search component", "components/HeroSearch.js");
expectFile("recently-used component", "components/RecentCalcs.js");
expectFile("recent tracker", "components/TrackRecent.js");
expectFile("calculator icons", "components/CalcIcon.js");
expectFile("branded 404", "app/not-found.js");
expectText("copy-result in readout", "components/Fields.js", "Copy result");
expectText("recent tracking on calculator pages", "app/calculators/[slug]/page.js", "TrackRecent");

console.log(`\nNumora tests: ${pass} passed, ${fail} failed`);
if (failures.length) {
  console.log("Failures:");
  for (const f of failures) console.log("  ✗ " + f);
  process.exit(1);
}
console.log("All green ✓");
