export const dynamic = "force-dynamic";
import Link from "next/link";
import { getSettings } from "../../lib/settings";
import { CALCULATORS } from "../../lib/calculators";
import { GUIDES } from "../../lib/guides";

export const metadata = {
  title: "About",
  description:
    "What Numora is, why every calculator shows its working, and how the site is checked, funded and kept private.",
};

export default async function AboutPage() {
  const settings = await getSettings();
  return (
    <div className="wrap">
      <div className="crumbs">Home / About</div>
      <div className="page-head">
        <h1>About {settings.siteName}</h1>
        <p className="promise">
          A small, stubborn idea: a calculator should show its working, the
          way a good teacher makes a student show theirs.
        </p>
      </div>
      <div className="prose">
        <p>
          {settings.siteName} is a collection of {CALCULATORS.length} everyday
          calculators — for loans and mortgages, exact ages and deadlines,
          calories and body composition, GPAs and exam targets — supported by{" "}
          {GUIDES.length} long-form guides. Every calculator page carries the
          same editorial layer: what the calculation is, when to use it, the
          formula in plain language, a worked example with real numbers, the
          mistakes people commonly make, and straight answers to frequent
          questions.
        </p>
        <h2>Why the working matters</h2>
        <p>
          Most calculator sites ask for blind trust: type numbers in, believe
          what comes out. That is a poor deal in both directions — you cannot
          catch the site&apos;s errors, and you cannot catch your own (the
          wrong unit, the term entered in years instead of months). When the
          formula and a worked example sit on the same page as the tool, both
          kinds of error become visible. If our maths is ever wrong, the page
          itself contains everything needed to prove it — and our{" "}
          <Link href="/contact">contact page</Link> is where to tell us.
        </p>
        <h2>How the site is checked</h2>
        <p>
          The calculation engine behind every tool is a single library of
          plain functions, tested automatically against independently known
          values — textbook loan payments, published WHO bands for BMI, the
          Mifflin–St Jeor equation for calories, standard amortisation for
          mortgages. The worked example on each page is generated from the
          same numbers the tests verify, so the explanation and the tool
          cannot quietly drift apart.
        </p>
        <h2>Private by architecture</h2>
        <p>
          Every calculation runs in your own browser. There are no accounts,
          no uploads, and no server that receives your salary, your weight or
          your loan amount — the numbers you type never leave your device.
          That is not a policy promise bolted onto a data-hungry design; it is
          simply how the site is built. Our{" "}
          <Link href="/privacy-policy">privacy policy</Link> describes the
          small print, including advertising cookies.
        </p>
        <h2>How it is funded</h2>
        <p>
          {settings.siteName} is free to use and supported by advertising.
          Ads keep the calculators free without sign-ups, paywalls or premium
          tiers — and they never interrupt a calculation in progress.
        </p>
        <h2>What it is not</h2>
        <p>
          The results here are estimates for planning and learning. They are
          not financial advice, medical diagnosis, or an official academic
          record, and the guides say so wherever it matters. For decisions
          with contracts or health attached, take our numbers to the
          professional involved — they will recognise the formulas.
        </p>
      </div>
    </div>
  );
}
