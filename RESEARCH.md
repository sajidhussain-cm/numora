# Numora — Concept Research

Date: 2026-12-01 · Prepared for the owner's standing brief: a new website that
(1) can carry Google AdSense, (2) has high traffic potential, (3) can be built
and run solo on the existing stack (Next.js, client-side first, no paid APIs).
The owner delegated the concept and the name; this file records the shortlist,
the evidence, and the pick.

## What the research says about AdSense on tool sites

- AdSense approval is an **editorial quality review**, not a functionality
  check. Tool-only sites are routinely rejected for **"low value content"**
  because a page of inputs and a result box gives reviewers nothing to judge:
  no evidence of who the site is for, whether it is trustworthy, or whether it
  is original. (adsenseaudit.net, "Can Tool Websites Get AdSense Approval?")
- The documented fix is a **content layer around the tools**: a real
  explanation of what each tool does and why it matters, the formula, a worked
  example with real numbers, common mistakes, and FAQs — plus the four trust
  pages (About, Contact, Privacy Policy, Terms), a sitemap, robots.txt, and
  enough substantive pages (guidance converges on ~25+ real URLs, pages of
  1,500+ characters of genuine text, not filler).
- Policy-safe categories named explicitly in approval guidance: **education,
  tools, finance calculators, tech help**. Nothing in the chosen concept goes
  near restricted categories.

## What the research says about demand

Calculator queries are among the largest evergreen search categories on the
web (indicative monthly volumes from trending-calculator trackers and Ahrefs'
study of calculator-driven traffic):

| Query family | Indicative demand |
|---|---|
| Percentage calculator | ~2.5M searches/mo |
| Mortgage calculator | ~2.2M/mo |
| BMI calculator | ~1.8M/mo |
| EMI / loan calculator | ~1.6M/mo |
| Age calculator | ~850K users/mo |
| Compound interest calculator | ~890K/mo |
| GPA calculator | ~300K/mo |
| Tip calculator | ~390K/mo |

Ahrefs documents single calculator pages driving 1.4M–3.5M organic visits.
Demand is evergreen (not seasonal news), global, and long-tail rich — every
calculator spawns variants ("…with tax", "…for students", "…in months") that a
well-structured hub can grow into over time.

## Candidate concepts weighed

| # | Concept | AdSense outlook | Traffic potential | Build effort | Verdict |
|---|---|---|---|---|---|
| 1 | **Everyday calculators + real guides** (money, dates, health, grades) | **Strong** — the documented approval path for tool sites is exactly this: tool + editorial layer. Finance/education are named policy-safe. | **Highest** — see table above; evergreen, global, long-tail. | Moderate — pure client-side math, no APIs. | ✅ **PICKED** |
| 2 | Text & word tools hub (word counter, case converter, text cleaners) | Weak–moderate — tools are near-zero-content by nature; pages are hard to make substantive without padding; "scaled thin template" pattern risk. | High for a few head terms (word counter), thin long-tail. | Low. | Rejected — weakest approval story. |
| 3 | Finance-only calculators (EMI/SIP/mortgage deep suite) | Moderate — high CPC, but YMYL-adjacent; needs heavy disclaimer care; narrower page count. | High value per visit, but head terms are owned by banks/fintechs with very strong domains. | Moderate. | Rejected — narrower and harder to rank than the broad hub; its best tools are inside #1 anyway. |
| 4 | Unit-converter hub (programmatic conversion pages) | Weak — thousands of near-identical auto-generated pages is the exact "scaled content" pattern reviewers flag. | Very high raw volume, near-zero per-page value. | Low–moderate. | Rejected — approval risk too high. |
| 5 | Date & time tools only (age, days-between, countdowns) | Moderate — approvable with guides, but a thin catalogue (~6 tools) struggles to reach page-count and breadth signals. | Good (age calculator is huge) but narrow. | Low. | Rejected as a standalone — folded into #1 as a category. |
| 6 | Facts/quizzes content site | Moderate — pure content can be approved, but quizzes are engagement-thin and facts content is heavily commoditised; slower to produce real value solo. | Moderate, trend-driven rather than evergreen. | High (constant content production). | Rejected — weakest effort-to-return ratio. |

Also excluded up front because the owner already runs them: PDF tools
(MyPDF Tools), URL shortener (SnipLink), AI-tools blog (Stackloria),
social-media agency (SMSA), e-commerce (4B Traders).

## The pick

**An everyday-calculators hub where every calculator ships with its working
shown** — a genuine guide on the same page: what the calculation is, when to
use it, the formula in plain language, a worked example with real numbers,
common mistakes, and FAQs. Launch catalogue: **16 calculators in 4 categories**
(Money, Dates & Time, Health, Grades & Study), **3 standalone guides**, the
four trust pages, category index pages — 25+ substantive URLs at launch, every
one of them original copy written for this site.

Why this wins on all three tests:

1. **AdSense** — it is built to the documented approval pattern from day one
   (tool = product, articles = proof, trust pages = approval), in named
   policy-safe categories, with no restricted content anywhere.
2. **Traffic** — it targets the largest evergreen query families on the web,
   with a structure (categories → calculators → guides) that can grow one
   long-tail page at a time without redesign.
3. **Buildable solo** — 100% client-side math: no APIs, no keys, no running
   costs, instant results, and a genuine privacy story ("your numbers never
   leave your browser") that is also a differentiator against ad-heavy rivals.

Honest limitation, recorded: the calculator namespace is crowded, including
very large incumbents. The counter-strategy is depth and trust — worked
examples, visible formulas, honest limitations on every page — plus the
owner's existing audience channels for first traffic. Rankings will be a
long-tail game, not an overnight one.

## The name

**Numora** — coined from *num-* (numbers) + *-ora*. Short (6 letters), easy to
say and spell, works as a noun ("check it on Numora"), carries no reference to
any tool or person, and — checked against the obvious collisions — is not the
name of an existing calculator website (the crowded Calc-/Tally-/Sum-/Fig-
namespace was deliberately avoided: CalcNest, Calcora, CalcDock, CalcCove,
Sumwise, Reckon and Figuro are all already calculator brands).

- Launch URL: `https://numora.vercel.app` (custom domain later, on the
  owner's word — same pattern as his other sites).
- GitHub repo (to be created by the owner at deploy time): `numora`.
- Tagline: **"Everyday calculators, with the working shown."**
