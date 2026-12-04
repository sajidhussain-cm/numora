export const dynamic = "force-dynamic";
import Link from "next/link";
import { getSettings } from "../lib/settings";
import {
  CALCULATORS, CATEGORIES, POPULAR_SLUGS,
  calculatorsInCategory, getCalculator, getCategory,
} from "../lib/calculators";
import { GUIDES } from "../lib/guides";
import CalcCard from "../components/CalcCard";
import CalcIcon from "../components/CalcIcon";
import GuideCard from "../components/GuideCard";
import HomeDemo from "../components/HomeDemo";
import HeroSearch from "../components/HeroSearch";
import HeroScene from "../components/HeroScene";
import Explorer from "../components/Explorer";
import RecentCalcs from "../components/RecentCalcs";
import Reveal from "../components/Reveal";
import CountUpFx from "../components/CountUpFx";

export const metadata = {
  // Absolute: the homepage shares a segment with the root layout, so the
  // layout's title template does not wrap it — spell the full pattern out.
  title: { absolute: "Everyday calculators — with the working shown | Numora" },
  alternates: { canonical: "/" },
};

const STICKERS = [
  { slug: "loan-calculator", label: "Loan" },
  { slug: "percentage-calculator", label: "Percentage" },
  { slug: "age-calculator", label: "Age" },
  { slug: "gpa-calculator", label: "GPA" },
];

// Short tile lines for the category playground (the full blurbs live on
// the category pages themselves).
const CAT_LINES = {
  money: "Loans, mortgages, savings goals, salary, discounts and tips.",
  "dates-time": "Exact ages, days between dates, and deadline counting.",
  health: "BMI, daily calories and body-fat estimates, honestly labelled.",
  "study-numbers": "Percentages, GPA, weighted grades and final-grade targets.",
};
const CAT_TILE = {
  money: "c1",
  "dates-time": "c2",
  health: "c3",
  "study-numbers": "c4",
};

export default async function HomePage() {
  const settings = await getSettings();
  const enabled = CALCULATORS.filter(
    (c) => settings.calculators[c.slug]?.enabled !== false
  );
  const popular = POPULAR_SLUGS.map((s) => getCalculator(s)).filter(
    (c) => c && settings.calculators[c.slug]?.enabled !== false
  );
  const searchCalcs = enabled.map((c) => ({
    slug: c.slug,
    name: c.name,
    short: c.short,
    keywords: c.keywords || [],
    categoryName: getCategory(c.category)?.name || "",
  }));
  const searchGuides = GUIDES.map((g) => ({
    slug: g.slug,
    title: g.title,
    description: g.description,
    category: g.category,
  }));
  const explorerCalcs = enabled.map((c) => ({
    slug: c.slug,
    name: c.name,
    categoryName: getCategory(c.category)?.name || "",
    calc: {
      slug: c.slug,
      name: c.name,
      short: c.short,
      category: c.category,
      guide: { example: { result: c.guide?.example?.result } },
    },
  }));
  const explorerCats = CATEGORIES.map((cat) => ({
    name: cat.name,
    count: calculatorsInCategory(cat.slug).filter(
      (c) => settings.calculators[c.slug]?.enabled !== false
    ).length,
  }));
  const headlineParts = (settings.heroHeadline || "").split(",");
  return (
    <>
      <section className="hero">
        <div className="wrap hero-in">
          <div>
            <span className="badge">
              <i /> {enabled.length} free calculators · no sign-up
            </span>
            <h1>
              {headlineParts[0]}
              {headlineParts.length > 1 ? "," : ""}{" "}
              <span className="u">
                {settings.heroAccent}
                <svg viewBox="0 0 200 12" preserveAspectRatio="none" aria-hidden="true">
                  <path d="M2 9 Q 50 2 100 7 T 198 6" fill="none" stroke="#FF6B4A" strokeWidth="5" strokeLinecap="round" />
                </svg>
              </span>
            </h1>
            <p className="lede">{settings.heroSubtext}</p>
            <HeroSearch calcs={searchCalcs} guides={searchGuides} />
            <div className="stickers">
              {STICKERS.map((s) => (
                <Link key={s.slug} href={`/calculators/${s.slug}`}>
                  <CalcIcon slug={s.slug} size={17} /> {s.label}
                </Link>
              ))}
            </div>
            <div className="stat-strip">
              <div className="stat"><b>{enabled.length}</b><span>Calculators</span></div>
              <div className="stat"><b>{CATEGORIES.length}</b><span>Categories</span></div>
              <div className="stat"><b>{GUIDES.length}</b><span>Full guides</span></div>
              <div className="stat"><b>0</b><span>Sign-ups, ever</span></div>
            </div>
          </div>
          <HeroScene />
        </div>
      </section>

      <svg className="wave" viewBox="0 0 1440 56" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 28 Q 180 56 360 28 T 720 28 T 1080 28 T 1440 28 L1440 56 L0 56 Z">
          <animate attributeName="d" dur="10s" repeatCount="indefinite" calcMode="spline" keyTimes="0;.5;1" keySplines="0.42 0 0.58 1;0.42 0 0.58 1" values="M0 28 Q 180 56 360 28 T 720 28 T 1080 28 T 1440 28 L1440 56 L0 56 Z;M0 34 Q 180 8 360 34 T 720 34 T 1080 34 T 1440 34 L1440 56 L0 56 Z;M0 28 Q 180 56 360 28 T 720 28 T 1080 28 T 1440 28 L1440 56 L0 56 Z" />
        </path>
      </svg>

      <section className="shelf">
        <div className="wrap">
          <RecentCalcs calcs={enabled} />
          <div className="sec-head">
            <div>
              <h2>The sticker shelf — most popular</h2>
              <p>
                The ones people reach for first — a loan payment before signing,
                an exact age for a form, a percentage in the middle of an
                argument, a BMI for a fresh start.
              </p>
            </div>
            <Link href="/calculators">See all {enabled.length} →</Link>
          </div>
          <div className="grid grid-4">
            {popular.map((c) => (
              <Reveal key={c.slug}>
                <CalcCard calc={c} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <Explorer calcs={explorerCalcs} categories={explorerCats} />
        </div>
      </section>

      <section className="cats">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <h2>Pick a corner of the playground</h2>
              <p>All {enabled.length} calculators, sorted into four friendly corners.</p>
            </div>
          </div>
          <div className="catgrid">
            {CATEGORIES.map((cat) => {
              const count = calculatorsInCategory(cat.slug).filter(
                (c) => settings.calculators[c.slug]?.enabled !== false
              ).length;
              return (
                <Reveal key={cat.slug}>
                  <article className={`cat ${CAT_TILE[cat.slug]}`}>
                    <CalcIcon slug={calculatorsInCategory(cat.slug)[0]?.slug} size={44} />
                    <h3>{cat.name}</h3>
                    <p>{CAT_LINES[cat.slug]}</p>
                    <Link className="go" href={`/category/${cat.slug}`}>
                      {count} calculator{count === 1 ? "" : "s"} →
                    </Link>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="band demo-band">
        <div className="wrap">
          <div className="band-inner">
            <h2>Try one, live</h2>
            <p className="band-sub">
              A real loan calculation, worked as you type — the whole site
              promises the working shown; here it is in ten seconds.
            </p>
            <HomeDemo />
          </div>
        </div>
      </section>

      <div className="white-band">
        <section className="guides-sec">
          <div className="wrap">
            <div className="sec-head">
              <div>
                <h2>Story-time for numbers</h2>
                <p>
                  Longer reads that explain the ideas behind the calculators —
                  written to be checked, with the numbers worked in the open.
                </p>
              </div>
              <Link href="/guides">All guides →</Link>
            </div>
            <div className="grid grid-3">
              {GUIDES.map((g) => (
                <Reveal key={g.slug}>
                  <GuideCard guide={g} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="trust-sec">
          <div className="wrap">
            <div className="sec-head">
              <div>
                <h2>How we check our math</h2>
              </div>
            </div>
            <div className="trust-grid">
              <img
                className="photo"
                src="/images/planning.jpg"
                alt="Two people working through figures on paper together"
                loading="lazy"
              />
              <div className="trust-points">
                <div>
                  <h3>Published formulas</h3>
                  <p>
                    Every calculator prints the formula it uses, in plain language,
                    on its own page. If our math is wrong, you can point at the
                    exact line where.
                  </p>
                </div>
                <div>
                  <h3>Worked examples</h3>
                  <p>
                    Each page works a real example end to end with real numbers —
                    the same numbers the calculator produces, so the explanation
                    and the tool can be verified against each other.
                  </p>
                </div>
                <div>
                  <h3>Private by design</h3>
                  <p>
                    Calculations run entirely in your browser. Your salary, your
                    weight, your loan — none of it is sent to a server, stored, or
                    seen by us.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="faq-sec">
          <div className="wrap">
            <div className="sec-head">
              <div>
                <h2>Questions, answered straight</h2>
              </div>
            </div>
            <div style={{ maxWidth: 760 }}>
              {[
                {
                  q: "Are the calculators really free?",
                  a: "Yes — every calculator and guide is free to use, with no sign-up, no limits and no premium tier.",
                },
                {
                  q: "Can I trust the results?",
                  a: "Every page shows its formula and a worked example you can verify by hand, and our calculation engine is tested against independently known values. Results are still estimates — for a binding decision (a loan contract, a medical question), confirm with the professional involved.",
                },
                {
                  q: "What happens to the numbers I type?",
                  a: "Nothing leaves your device. The math runs in your browser's own code; there is no account, no upload and no history kept on any server.",
                },
                {
                  q: "A calculator I need is missing. Will you add it?",
                  a: "Quite possibly — the catalogue grows by request. Send the suggestion through the contact page; the most-asked-for tools get built first.",
                },
              ].map((f) => (
                <div className="faq-item" key={f.q}>
                  <h3>{f.q}</h3>
                  <p>{f.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
      <CountUpFx />
    </>
  );
}
