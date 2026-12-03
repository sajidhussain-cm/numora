# Numora — Design Identity

Format follows the Google design.md standard adopted in the Vibe Builder
library: tokens first, rationale after. This file is the single source of
truth for how Numora looks; if a screen disagrees with it, the screen is
wrong.

## Concept

**Midnight & Amber.** Numora after dark: a deep midnight-ink world lit by
one warm amber light. The hero is a real photograph under midnight; the
reading sections sit on warm cream paper; every result glows out of a
midnight panel in big Bricolage numerals. The feeling to aim for: a
premium fintech product at night — rich, confident, exact — never a pale
institutional worksheet.

Distinct from the owner's other sites on purpose: not 4B's ivory/emerald
serif luxury, not SoftBazaar's sky gradient, not Stackloria's crimson
editorial, not SnipLink's lavender, not MyPDF's pink/violet, not SMSA's
paper-and-ink. Numora is **midnight, amber and warm cream**.

## Tokens

```yaml
color:
  night:        "#0A0F1E"   # deep midnight — hero, header, footer, result panels
  night-2:      "#111A30"   # raised midnight surface (cards on midnight)
  night-3:      "#1D2A47"   # hairlines on midnight
  night-text:   "#F3EDDC"   # warm white on midnight
  night-muted:  "#A79E8A"   # warm grey on midnight
  amber:        "#F6A21E"   # the light — buttons, accents, active states
  amber-bright: "#FFB224"   # amber at full glow (only on midnight)
  amber-deep:   "#9A6206"   # amber dark enough for text on cream (AA)
  amber-tint:   "#FBEED3"   # amber wash — worked-example boxes
  paper:        "#FAF5EB"   # warm cream reading ground
  paper-2:      "#F2EAD8"   # deeper cream — bands, chips, unit tabs
  card:         "#FFFDF8"   # card face on cream
  ink:          "#1A1508"   # primary text on cream
  muted:        "#6E6350"   # secondary text on cream
  line:         "#E2D7BF"   # hairlines on cream
  line-strong:  "#C6B691"   # input borders on cream
  danger:       "#B3372C"   # errors and warnings only
type:
  display: "Bricolage Grotesque"  # headings + big numerals (700/800)
  body:    "Manrope"              # text, labels, figures (400–800)
radius:
  card: 14px
  panel: 20px                     # rounder, modern — deliberately unlike Ledger's 6px
shadow:
  card: "0 14px 30px -18px rgba(26,21,8,.35)"
  frame: "0 30px 60px -28px rgba(4,7,17,.65)"
```

Figures are tabular everywhere (`font-variant-numeric: tabular-nums` on
the body), so columns of numbers align. Result panels are midnight with a
white headline numeral and an amber label. **Amber is the only accent** —
no green, no blue; "on" states, switches and success all read amber.
Text amber on cream is always `amber-deep` (AA); bright amber is reserved
for midnight grounds and large display type.

## The mark

Three rising amber bars whose tops trace an **N**, joined by a cream line
ending in a dot — growth and the brand initial in one gesture, on a
midnight rounded tile. It lives in `components/LogoMark.js`, `app/icon.svg`
and the generated favicon set (`tests/make-icons.py`). Never a plain
letter tile.

## Layout rules

- Max content width 1180px; calculator pages use a 5/7 split on desktop
  (instrument left, midnight readout right — the readout sticks while the
  guide scrolls), stacking on mobile with the result directly under the
  inputs.
- Every calculator instrument opens with a midnight head bar ("Your loan",
  "Your BMI"…) and an amber "Updates live" note.
- Every calculator page: breadcrumb → title + one-line promise → the
  instrument → the guide ("The working": explanation, formula in a
  midnight panel with an amber spine, worked example in an amber-tint
  panel, mistakes, FAQ) → related calculators.
- Homepage: full-bleed photo hero under midnight (headline, live search
  with suggestions, the working loan demo in dark glass, stat row) →
  Recently used (device memory, only when non-empty) → Popular
  calculators (curated order, icon cards) → category photo cards →
  guides on a midnight band → "how we check our math" trust band on deep
  cream → FAQ.
- Every calculator carries its own hand-drawn stroke icon
  (`components/CalcIcon.js`) in a midnight chip on its card.
- Currency and units are labels, never part of the number string. Units
  sit in a fixed chip attached to the right of the input they belong to.
- Invalid input is a designed state: the field shows an inline message in
  `danger`, and the result panel shows a neutral "—" placeholder. A
  calculator never presents $0.00 as if it were an answer.
- Every readout carries a **Copy result** button (amber outline on
  midnight) that puts the result on the clipboard as plain text.

## Admin panel identity

**The back office after dark:** a sidebar darker than the public midnight
(`#05080F`) with an amber right edge, warm cream workspace, amber-topped
stat cards, amber switches and pill save buttons. In the Midnight & Amber
family but denser and darker than the public site — a working console,
deliberately unlike every other panel the owner has.

## Motion

GSAP, used sparingly: hero elements settle in on load (one short
timeline), cards rise 14px on first scroll into view. Everything must
respect `prefers-reduced-motion`, and no content may depend on motion to
be visible (transform-only reveals; opacity is never touched).

## Photography

Self-hosted in `public/images` (Unsplash, verified file-by-file):
`hero-desk.jpg` (dark desk flat-lay, hero), `cat-money.jpg`,
`cat-dates.jpg`, `cat-health.jpg`, `cat-study.jpg` (category cards +
banners), plus the guide/trust set (`seedling`, `papers`, `planner`,
`planning`). Below-fold images lazy-load; the hero image is eager with
`fetchpriority="high"`.
