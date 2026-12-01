# Numora — Design Identity

Format follows the Google design.md standard adopted in the Vibe Builder
library: tokens first, rationale after. This file is the single source of
truth for how Numora looks; if a screen disagrees with it, the screen is
wrong.

## Concept

**The Ledger.** Numora reads like the public face of a long-established
bank or professional institution: white pages, bank-navy structure, one
cobalt blue for action, dense factual grids, and figures set in tabular
numerals throughout. No textures, no decoration for its own sake — trust
comes from order, alignment and restraint. The feeling to aim for: a
printed annual statement crossed with a modern banking dashboard — calm,
exact, verifiable.

Distinct from the owner's other sites on purpose: not 4B's emerald/gold
serif luxury, not MyPDF's pink/violet, not SnipLink's lavender, not SMSA's
vermillion on white, not Stackloria's crimson editorial. Numora is
**white, navy and cobalt**.

## Tokens

```yaml
color:
  bg:           "#FFFFFF"   # page background
  surface:      "#F5F8FA"   # recessed bands — hero, trust band, table stripes
  surface-2:    "#EDF2F6"   # deeper recess — chips, mobile nav
  ink:          "#13222D"   # primary text
  muted:        "#55687A"   # secondary text
  line:         "#D7E0E8"   # hairlines, card borders
  line-strong:  "#B9C9D6"   # table rules, input borders
  navy:         "#0B3556"   # bank navy — headings, result panels, footer
  navy-deep:    "#082942"   # footer base, announcement bar, admin sidebar
  blue:         "#0B65A0"   # cobalt — links, buttons, active states
  blue-dark:    "#084E7C"   # cobalt hover / pressed
  blue-tint:    "#E3EEF6"   # callouts, worked-example boxes
  danger:       "#B3372C"   # errors and warnings only
type:
  display: "Libre Franklin"  # headings — extra-bold institutional grotesque
  body:    "IBM Plex Sans"   # reading text, labels, figures
radius:
  card: 6px                  # deliberately squarer than the owner's other sites
  panel: 8px                 # instruments, demo card, admin panels
shadow:
  card: "0 1px 2px rgba(11,53,86,.05)"
  frame: "0 18px 44px -22px rgba(11,53,86,.35)"
```

Figures are tabular everywhere (`font-variant-numeric: tabular-nums` on
the body), so columns of numbers align like a statement. Result panels
invert to `navy` with white numerals. **No green anywhere** — success and
"on" states use cobalt, never a green tick or switch.

## Layout rules

- Max content width 1180px; calculator pages use a 5/7 split on desktop
  (instrument left, result readout right — the readout sticks while the
  guide scrolls), stacking on mobile with the result directly under the
  inputs.
- Every calculator instrument opens with a navy head bar ("Your loan",
  "Your BMI"…) and an "Updates live" note, so the tool reads as one
  framed instrument, not loose form fields.
- Every calculator page: breadcrumb → title + one-line promise → the
  instrument → the guide ("The working": explanation, formula in a navy
  panel, worked example in a blue-tint panel, mistakes, FAQ) → related
  calculators. Same skeleton, never the same words.
- Homepage: pale-surface hero with a cobalt-accented headline, a live
  loan demo card, a stat row; featured calculators (four-up); category
  panels with header bands and counts; the three guides as photo cards;
  a "how we check our math" trust band with photo; FAQ.
- Currency and units are labels, never part of the number string. Units
  sit in a fixed chip attached to the right of the input they belong to.
- Invalid input is a designed state, not an accident: the field shows an
  inline message in `danger`, and the result panel shows a neutral "—"
  placeholder. A calculator never presents $0.00 as if it were an answer.

## Admin panel identity

**The back office of the same institution:** deep-navy sidebar with the
brand tile, white workspace on a pale surface, cobalt active states and
switches, navy-topped stat cards. In the Ledger family but denser and
darker than the public site — a working console, deliberately unlike
every other panel the owner has.

## Motion

GSAP, used sparingly: hero elements settle in on load (one short
timeline), cards rise 14px on first scroll into view. Everything must
respect `prefers-reduced-motion`, and no content may depend on motion to
be visible.
