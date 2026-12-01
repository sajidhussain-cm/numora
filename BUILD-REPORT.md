# Numora — Build Report

**Date:** 2026-12-01 · **Project:** `~/workspace/numora/` · **Commit:** `cb2add0` (main, local)
**Deploy status:** **Complete and tested locally; NOT live yet.** Pushing
needs a GitHub repo that doesn't exist yet, and this machine holds no
GitHub/Vercel account credentials (gh CLI signed out; Vercel connector
`not_connected`; SSH deploy keys work only for existing repos). Exact
5-minute path to live: **DEPLOY-RUNBOOK.md**. Target launch address:
**https://numora.vercel.app**. No live URL is claimed because none exists.

---

## 1. The concept (research summary — full detail in RESEARCH.md)

**Numora — everyday calculators, with the working shown.** Seventeen
calculators across money, dates & time, health and study — and every
calculator page carries a genuine, original guide on the same page: what
the number is, when to use it, the formula in plain language, a worked
example with real figures, the mistakes people make, and FAQs.

Why this concept won a six-way shortlist (calculators+guides, text tools,
finance-only, converters, date-only, quizzes/facts):

- **AdSense fit:** Google's own reviewers reject tool-only sites as "low
  value content" (a documented rejection reason — adsenseaudit.net's
  approval guide). The documented fix is exactly this: substantive
  original editorial content wrapped around the utility. Numora is built
  that way from page one, plus About/Contact/Privacy/Terms with real copy.
- **Demand:** calculator queries are among the largest evergreen searches
  on the web (percentage ≈2.5M/mo, mortgage ≈2.2M/mo, BMI ≈1.8M/mo,
  EMI/loan ≈1.6M/mo globally, indicative figures from public keyword
  data); Ahrefs documents single calculator pages driving 1.4M–3.5M
  visits. Calculators also earn backlinks naturally.
- **Buildable solo:** all maths is client-side JavaScript — no paid APIs,
  no database, no per-visit cost.
- **No overlap** with the owner's other properties (PDF tools, URL
  shortener, AI-tools blog, social agency, khussa store).

## 2. The name

**Numora** — coined from *num-* (numbers) with a soft *-ora* ending:
short, brandable, pronounceable in English and Urdu, and free of the
crowded "Calc-" namespace (CalcNest, Calcora, CalcDock, CalcCove,
Sumwise, Reckon, Figuro and TallyForge were all found taken by existing
calculator brands during the naming check). Tagline: *"Everyday
calculators, with the working shown."*

## 3. What's built

**Public site**
- Homepage: ink hero with a **live loan demo** (type, and the payment
  updates), stat ledger, featured calculators, per-category ledgers, the
  guides shelf, a trust band, FAQs.
- **17 calculators**, each fully working with live results as you type:
  Loan (with month-by-month amortisation schedule), Mortgage (P&I +
  tax/insurance/PMI breakdown), Compound Interest (year table + growth
  bars), Savings Goal, Salary (hourly↔annual), Discount, Tip, Age
  (exact, with next-birthday countdown), Days Between Dates, Date
  Calculator (add/subtract days/weeks/months/years), BMI, Calorie (BMR/
  TDEE), Body Fat (US Navy method), Percentage (three modes), GPA
  (dynamic course rows), Weighted Grade, Final Grade ("what do I need
  on the final?").
- Every calculator page: breadcrumb, the instrument, an ink readout
  panel, then the full guide — intro, how-to steps, formula box, worked
  example, mistakes, FAQs — plus related calculators.
- **3 long-form guides** (compound interest, an honest BMI explainer,
  how GPA works and how to raise it), a guides index, 4 category pages,
  a searchable calculators index (live search incl. keywords like "emi").
- About, Contact (mailto-composing form — no fake submissions), Privacy
  Policy (includes the AdSense/DoubleClick cookie disclosure AdSense
  requires), Terms — all genuine original copy.
- SEO: per-page titles/descriptions, Open Graph + Twitter cards,
  canonical URLs, `sitemap.xml` (31 URLs, respects admin on/off flags),
  `robots.txt` (admin/API disallowed), favicon set
  (`icon.svg` + multi-size `favicon.ico` + `apple-icon.png`).

**Admin panel** (`/admin`, own dark "back office" design — deliberately
unlike the other five panels)
- Password login (signed, httpOnly session cookie; wrong password → 401).
- Dashboard: counts + site-at-a-glance + common jobs.
- **Site settings**: name, tagline, description, contact email, footer
  note, hero headline/accent/subtext, announcement bar on/off + text,
  and the **AdSense publisher ID** field — paste `ca-pub-…` after
  approval and the ad script loads site-wide automatically.
- **Calculators page**: per-calculator live on/off (page 404s, leaves
  nav/search/sitemap) and featured toggles for the homepage row.
- **Admin credentials:** address `/admin`; default password
  **`numora-admin`** (the house pattern, same style as the other
  panels). Set the `ADMIN_PASSWORD` environment variable at deploy time
  to replace it — the panel itself warns while the default is in use.

**Design** (full system in DESIGN.md): "the draughtsman's worksheet" —
warm paper `#F6F1E7`, ink navy, amber, petrol; Space Grotesk display,
Inter body, **Space Mono for every numeral**; graph-paper grid motif in
the hero; ink readout panels; per-category accent system. Distinct from
all five existing properties.

## 4. Resources used (Vibe Builder library)

Per the standing rule, RESOURCE-LIBRARY.md was consulted before building
(and re-checked for the parallel expansion — not yet landed at build
time; nothing new was pending use):

- **design.md standard** — DESIGN.md authored before code (tokens,
  components, voice, accessibility).
- **Taste (design)** — art direction: one idea ("the worksheet") executed
  everywhere; no gradients, no stock look.
- **GSAP + ScrollTrigger** — installed (`gsap` in package.json) for the
  Reveal component (fade/rise on scroll, `prefers-reduced-motion` safe).
- **shadcn/ui** — used as a component-pattern reference only; the house
  stack is plain CSS (as on the other sites), so nothing was vendored.
- **Impeccable (design)** — applied as the QC pass: screenshot review of
  home/loan/mobile, which caught and fixed a 1-cent guide/readout
  mismatch and two mobile overflows.
- **Library findings applied:** favicon wired as file conventions (the
  4B lesson), per-project admin patterns, Next.js SEO conventions.

## 5. Test results (all actually run, 2026-12-01)

- **Unit + content tests** (`npm test`, `tests/run-tests.mjs`):
  **107 passed, 0 failed** — every formula checked against known values
  (EMI $483.58 on $20k/7.5%/48mo; mortgage P&I $1,798.65; compound
  $16,288.95 on $10k/5%/10y; BMI 22.9; BMR 1,649; GPA 3.57; final-grade
  need 78%; leap-year and date-edge cases), plus content gates: all 17
  guides ≥380 words with formula + example + ≥3 FAQs; all 3 long guides
  ≥700 words.
- **Production build** (`npm run build`): clean; 30 routes; First Load JS
  87 kB shared, home 145 kB, calculator pages 107 kB.
- **Route sweep** (curl against `next start`): 20/20 key routes 200 —
  home, index, one calculator per category, categories, guides, trust
  pages, sitemap, robots, all three favicon files, admin login.
- **Browser tests** (headless Chromium via Playwright, desktop 1440 +
  mobile 390): **zero console errors, zero page errors** on 7 pages × 2
  viewports; Space Grotesk confirmed as the computed headline font; loan
  readout updates live on edit ($483.58 → $2,417.89 at $100k); search
  "emi" filters correctly; admin login through the real UI reaches the
  dashboard.
- **Admin flow** (curl + browser): wrong password 401 → correct password
  session → settings PUT → announcement bar appears on the homepage →
  disabling the Tip Calculator makes its page 404 and removes it from
  the sitemap → reset restores. All verified live against the running
  server.
- **Responsive fixes made from testing:** two mobile overflows found
  (loan +84px, compound +21px at 390px) — fixed (grid `min-width: 0`,
  formula wrapping) and re-measured at **0px** on all pages.
- **Accuracy fix made from testing:** the loan guide's example now reads
  $483.58 / ≈$3,212 — matching the calculator to the cent.

## 6. Remaining limitations (honest list)

1. **Not deployed** — needs the owner-side repo creation + Vercel import
   in DEPLOY-RUNBOOK.md (≈5 minutes; credentials were genuinely
   unavailable to this build session).
2. **Settings persistence on Vercel:** panel edits live in
   `data/settings.json`; Vercel's ephemeral filesystem resets them on
   redeploy. Runbook documents the one-file fix (Vercel KV) — same
   caveat class as the existing panels.
3. **Contact email is a placeholder** (`hello@numora.example`) until a
   real mailbox/domain exists; it's one admin field to change.
4. **AdSense not applied for** — by design: application needs the live
   site on its real domain with indexed pages; the site is built to the
   approval checklist (original content depth, trust pages, cookie
   disclosure, ads.txt step documented in the runbook).
5. Health calculators carry honest "not medical advice" notes; figures
   are estimates by design and say so on the page.
