# Numora — Design Identity

Format follows the Google design.md standard adopted in the Vibe Builder
library: tokens first, rationale after. This file is the single source of
truth for how Numora looks; if a screen disagrees with it, the screen is
wrong.

## Concept

**The draughtsman's worksheet.** Numora is a precision instrument you can
read like a notebook: warm graph paper, deep ink-navy structure, amber
highlights where a teacher's pencil would underline the answer. Numbers are
set in a mono face and treated as the heroes of every page. The feeling to
aim for: a well-kept ledger crossed with a modern instrument panel — calm,
exact, trustworthy. Nothing glows, nothing gradients for decoration's sake;
depth comes from rules, grids and type.

Distinct from the owner's other sites on purpose: not 4B's emerald/gold
serif luxury, not MyPDF's pink/violet, not SnipLink's lavender, not SMSA's
vermillion on white, not Stackloria's crimson editorial. Numora is
**paper, ink and amber**.

## Tokens

```yaml
color:
  paper:        "#F6F1E7"   # warm worksheet paper — page background
  paper-deep:   "#EFE7D6"   # recessed panels, table stripes
  card:         "#FFFDF7"   # calculator + content cards
  ink:          "#17293B"   # primary text, header structure
  ink-deep:     "#0E1B28"   # footer, admin sidebar, hero base
  ink-soft:     "#54626E"   # secondary text
  line:         "#D9CFB8"   # hairlines, graph rules
  line-strong:  "#B9AB8C"
  amber:        "#D98E1B"   # the pencil underline — accents, active states
  amber-deep:   "#B06F0E"   # amber text on paper (contrast-safe)
  amber-tint:   "#F7E7C6"   # result washes, callouts
  petrol:       "#175263"   # secondary accent — links, category colour 2
  petrol-tint:  "#DCE9EA"
  danger:       "#B3372C"
  ok:           "#2E7D4F"
type:
  display: "Space Grotesk"   # headings — technical, characterful grotesque
  body:    "Inter"           # reading text
  mono:    "Space Mono"      # every number, result, formula and table figure
radius:
  card: 10px                 # deliberately squarer than the owner's other sites
  control: 8px
shadow:
  card: "0 1px 0 rgba(23,41,59,.05), 0 12px 28px -18px rgba(23,41,59,.35)"
  frame: "0 24px 60px -30px rgba(14,27,40,.5)"
```

Graph-paper motif: the hero and section bands carry a faint ruled grid
(CSS background, 28px squares, `line` at low alpha) — a texture, never a
picture. Result panels invert to `ink` with amber numerals, like a readout.

## Layout rules

- Max content width 1160px; calculator pages use a 5/7 split on desktop
  (instrument left, result readout right — the readout sticks while the
  guide scrolls), stacking on mobile with the result directly under the
  inputs.
- Every calculator page: breadcrumb → title + one-line promise → the
  instrument → the guide ("The working": explanation, formula, worked
  example, mistakes, FAQ) → related calculators. Same skeleton, never the
  same words.
- Homepage: ink hero with the grid, a live mini-calculator demo, a stat
  strip in mono; then category ledgers; featured calculators; the three
  guides; a "how we check our maths" trust band; FAQ.
- Numbers always in mono, tabular, right-aligned in tables. Currency and
  units are labels, never part of the number string.

## Admin panel identity

**The back office of the same workshop:** deep ink sidebar with amber
active rules, paper workspace, mono figures, square corners. Deliberately
unlike the public site's warmth-first layout and unlike every other panel
the owner has — this one reads as an instrument console: dense, quiet,
all business.

## Motion

GSAP, used sparingly: hero elements settle in on load (one short timeline),
cards rise 8px on first scroll into view, result readouts count/tick to
their value. Everything must respect `prefers-reduced-motion`, and no
content may depend on motion to be visible.
