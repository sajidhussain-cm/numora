export const dynamic = "force-dynamic";
import Link from "next/link";
import { getSettings } from "../lib/settings";
import {
  CALCULATORS, CATEGORIES, POPULAR_SLUGS, CATEGORY_IMAGES,
  calculatorsInCategory, getCalculator, getCategory,
} from "../lib/calculators";
import { GUIDES } from "../lib/guides";
import CalcCard from "../components/CalcCard";
import GuideCard from "../components/GuideCard";
import HomeDemo from "../components/HomeDemo";
import HeroSearch from "../components/HeroSearch";
import RecentCalcs from "../components/RecentCalcs";
import Reveal from "../components/Reveal";

export const metadata = {
  // Absolute: the homepage shares a segment with the root layout, so the
  // layout's title template does not wrap it — spell the full pattern out.
  title: { absolute: "Everyday calculators — with the working shown | Numora" },
  alternates: { canonical: "/" },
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
  const headlineParts = (settings.heroHeadline || "").split(",");
  return (
    <>
      <section className="hero">
        <img
          className="hero-bg"
          src="/images/hero-desk.jpg"
          alt=""
          aria-hidden="true"
          fetchpriority="high"
        />
        <div className="wrap hero-in">
          <div>
            <p className="eyebrow">Everyday calculators</p>
            <h1>
              {headlineParts[0]}
              {headlineParts.length > 1 ? "," : ""}{" "}
              <span className="accent">{settings.heroAccent}</span>
            </h1>
            <p className="lede">{settings.heroSubtext}</p>
            <HeroSearch calcs={searchCalcs} guides={searchGuides} />
            <div className="hero-cta" style={{ marginTop: 18 }}>
              <Link href="/calculators" className="btn btn-primary">
                Browse all calculators
              </Link>
              <Link href="/guides" className="btn btn-outline">
                Read the guides
              </Link>
            </div>
            <div className="stat-strip">
              <div className="stat"><b>{enabled.length}</b><span>Calculators</span></div>
              <div className="stat"><b>{CATEGORIES.length}</b><span>Categories</span></div>
              <div className="stat"><b>{GUIDES.length}</b><span>Full guides</span></div>
              <div className="stat"><b>0</b><span>Sign-ups, ever</span></div>
            </div>
          </div>
          <Reveal>
            <HomeDemo />
          </Reveal>
        </div>
      </section>

      <RecentCalcs calcs={enabled} />

      <section className="section wrap">
        <div className="section-head">
          <h2>Popular calculators</h2>
          <div className="rule" />
        </div>
        <p className="section-sub">
          The ones people reach for first — a loan payment before signing, an
          exact age for a form, a percentage in the middle of an argument, a
          BMI for a fresh start.
        </p>
        <div className="grid grid-4">
          {popular.map((c) => (
            <Reveal key={c.slug}>
              <CalcCard calc={c} />
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section wrap">
        <div className="section-head">
          <h2>Browse by category</h2>
          <div className="rule" />
        </div>
        <p className="section-sub">
          Four categories, every calculator with its formula and a worked
          example on the same page.
        </p>
        <div className="grid grid-2">
          {CATEGORIES.map((cat) => {
            const calcs = calculatorsInCategory(cat.slug).filter(
              (c) => settings.calculators[c.slug]?.enabled !== false
            );
            const img = CATEGORY_IMAGES[cat.slug];
            return (
              <Reveal key={cat.slug}>
                <div className="cat-card">
                  <div className="cat-photo">
                    {img ? <img src={img.src} alt={img.alt} loading="lazy" /> : null}
                    <h3>{cat.name}</h3>
                    <span className="cat-count">
                      {calcs.length} calculator{calcs.length === 1 ? "" : "s"}
                    </span>
                  </div>
                  <div className="cat-body">
                    <p className="blurb">{cat.blurb}</p>
                    <ul>
                      {calcs.map((c) => (
                        <li key={c.slug}>
                          <Link href={`/calculators/${c.slug}`}>{c.name}</Link>
                        </li>
                      ))}
                    </ul>
                    <Link href={`/category/${cat.slug}`} className="cat-all">
                      All {cat.name} calculators →
                    </Link>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      <section className="guides-band">
        <div className="wrap section">
          <div className="section-head">
            <h2>From the guides</h2>
            <div className="rule" />
          </div>
          <p className="section-sub">
            Longer reads that explain the ideas behind the calculators —
            written to be checked, with the numbers worked in the open.
          </p>
          <div className="grid grid-3">
            {GUIDES.map((g) => (
              <Reveal key={g.slug}>
                <GuideCard guide={g} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="trust-band" style={{ marginTop: 0 }}>
        <div className="wrap section">
          <div className="section-head">
            <h2>How we check our math</h2>
            <div className="rule" />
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

      <section className="section wrap" style={{ paddingBottom: 8 }}>
        <div className="section-head">
          <h2>Questions, answered straight</h2>
          <div className="rule" />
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
      </section>
    </>
  );
}
