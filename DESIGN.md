# Numora — Design Identity

Format follows the Google design.md standard adopted in the Vibe Builder
library: tokens first, rationale after. This file is the single source of
truth for how Numora looks; if a screen disagrees with it, the screen is
wrong.

## Concept

**Playbook** (owner-approved Design 5, applied site-wide 2026-12-04).
A bright playground for numbers: sky-blue ground, deep navy ink, sunny
yellow and coral, chunky bordered "sticker" cards with hard offset
shadows, a hand-drawn calculator character who waves from the hero, and
a full dark mode for after hours. The feeling to aim for: the friendliest
maths book you ever owned — playful on the surface, exact underneath,
with every result shown with its working.

Distinct from the owner's other sites on purpose: not 4B's ivory/emerald
serif luxury, not SoftBazaar's sky gradient store, not Stackloria's
crimson editorial, not SnipLink's lavender, not MyPDF's pink/violet, not
SMSA's paper-and-ink. Numora is **sky, navy, sun and coral**.

## Tokens

```yaml
color:
  sky:          "#EAF4FF"   # page ground
  band:         "#FFFFFF"   # full-bleed light sections (shelf, guides)
  ink:          "#173A5E"   # text + chunky 2.5px borders
  ink-2:        "#0F2A46"   # footer ground
  sun:          "#FFC93C"   # sunny yellow — badges, toggle, highlights
  sun-d:        "#E8A90C"   # sun, dark enough for focus rings
  coral:        "#FF6B4A"   # the action colour — CTAs, accents
  coral-d:      "#F0522F"   # coral hover / text-grade coral
  mint:         "#39C48D"
  grape:        "#8B7CF6"
  paper:        "#FFFFFF"   # card + pill surfaces
  muted:        "#52708F"   # secondary text (AA on sky and white)
  line:         "#DCE9F7"   # hairlines
  line-strong:  "#B9CFE6"
  navy:         "#173A5E"   # fixed panel navy (readouts, formula boxes)
  on-navy:      "#DCE9F7"
  on-navy-muted:"#9DB8D2"
  cat-money:    "#2E7D5B"
  cat-dates:    "#2F6FBE"
  cat-health:   "#E4572E"
  cat-study:    "#6C55D9"
  danger:       "#C23B22"
dark:                        # html.dark — same tokens after dark
  sky:          "#0D2138"
  band:         "#102A47"
  ink:          "#EAF3FF"   # borders flip light with the text
  ink-2:        "#081A2E"
  paper:        "#16304F"
  muted:        "#A9C3DE"
  line:         "#2A4A6E"
type:
  display: "Fredoka"        # headings, big numerals (500/600/700)
  body:    "Nunito Sans"    # text, labels, figures (400/600/700/800)
radius:
  card: 24px                # chunky sticker cards
  panel: 28px               # explorer band
  pill: 999px               # header bar, buttons, chips, tabs
shadow:
  pop:   "0 6px 0 rgba(23,58,94,.9)"   # the hard offset sticker shadow
  soft:  "0 10px 30px rgba(23,58,94,.10)"
```

Figures are tabular everywhere (`font-variant-numeric: tabular-nums` on
the body), so columns of numbers align. Result panels are fixed navy in
both modes, with the headline number in Fredoka sun-yellow.

**The look is token-driven.** Every colour lives in the `:root` block at
the top of `app/globals.css`; components never hard-code colour. A future
restyle ("look") = retune that block plus the `html.dark` block. The only
fixed colours are the navy panels (navy in both modes), the category
tile colours, the icon-chip tints, and the example box (a sun-tint sticky
note with navy text in both modes).

## Motion

CSS only (transform/opacity), no JS animation libraries. The hero
character bobs, blinks, waves and presses its own keypad button; coins
float; the chart line draws itself; sections rise in on load; cards use
springy `cubic-bezier(.34,1.56,.64,1)` hover physics; worked-example
numbers count up when scrolled into view (homepage). Scroll reveals are
transform-only (never opacity) per the standing QA rule, and
`prefers-reduced-motion` neutralises everything.

## Dark mode

A sun/moon toggle in the header pill flips the `dark` class on `<html>`;
the choice persists in `localStorage` (`numora_dark`) and is restored
before first paint by an inline script in `app/layout.js`. Because the
chunky borders use the same `--ink` token as the text, they flip light
in dark mode automatically — every surface stays legible.

## Mark

A navy calculator with a white display and keypad dots on a sunny disc
(`components/LogoMark.js`, `app/icon.svg`; `tests/make-icons.py`
regenerates the .ico/PNG set from the same geometry).
