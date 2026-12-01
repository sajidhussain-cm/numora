// ── Site settings ──────────────────────────────────────────────────────────
// Everything the owner can change from /admin lives in one settings
// document: brand text, homepage hero copy, the announcement bar, the
// contact email, the AdSense publisher ID, and a per-calculator
// enabled/featured map.
//
// Storage follows the pattern of the owner's other sites: a local JSON
// file (data/settings.json) when present, otherwise the built-in defaults
// below. On hosts with an ephemeral filesystem (Vercel), edits persist
// until the next redeploy unless a database store is wired in — the
// document shape is deliberately store-agnostic so a Supabase
// `site_settings` row can replace the file without touching callers.
//
// This module is server-only. Client components receive settings as props.
import { promises as fs } from "fs";
import path from "path";
import { cache } from "react";
import { SITE_NAME, SITE_TAGLINE, SITE_DESCRIPTION, CONTACT_EMAIL } from "./site";
import { CALCULATORS } from "./calculators";

const LOCAL_FILE = path.join(process.cwd(), "data", "settings.json");
const clone = (v) => JSON.parse(JSON.stringify(v));

export function defaultSettings() {
  return {
    siteName: SITE_NAME,
    tagline: SITE_TAGLINE,
    description: SITE_DESCRIPTION,
    heroHeadline: "Everyday calculators,",
    heroAccent: "with the working shown.",
    heroSubtext:
      "Loans, ages, calories, grades — get the answer, then see the formula, a worked example and the mistakes to avoid. Free, instant, and private: your numbers never leave your browser.",
    announcement: {
      enabled: false,
      text: "",
    },
    contactEmail: CONTACT_EMAIL,
    footerNote:
      "Every calculation runs in your browser. Numora never sees, stores or sends the numbers you enter.",
    adsensePublisherId: "", // e.g. "ca-pub-0000000000000000" — set after AdSense approval
    calculators: Object.fromEntries(
      CALCULATORS.map((c) => [
        c.slug,
        {
          enabled: true,
          featured: ["loan-calculator", "age-calculator", "bmi-calculator", "percentage-calculator"].includes(c.slug),
        },
      ])
    ),
  };
}

function mergeSettings(base, override) {
  if (!override || typeof override !== "object") return base;
  const out = { ...base };
  for (const key of Object.keys(base)) {
    if (override[key] === undefined) continue;
    if (
      typeof base[key] === "object" &&
      base[key] !== null &&
      !Array.isArray(base[key]) &&
      typeof override[key] === "object"
    ) {
      out[key] = mergeSettings(base[key], override[key]);
    } else {
      out[key] = override[key];
    }
  }
  // Calculator map merges per-slug so new calculators get defaults.
  if (override.calculators && typeof override.calculators === "object") {
    out.calculators = { ...base.calculators };
    for (const [slug, val] of Object.entries(override.calculators)) {
      out.calculators[slug] = { ...(base.calculators[slug] || { enabled: true, featured: false }), ...val };
    }
  }
  return out;
}

export const getSettings = cache(async () => {
  const defaults = defaultSettings();
  try {
    const raw = await fs.readFile(LOCAL_FILE, "utf8");
    return mergeSettings(defaults, JSON.parse(raw));
  } catch {
    return defaults;
  }
});

export async function saveSettings(next) {
  const merged = mergeSettings(defaultSettings(), next);
  await fs.mkdir(path.dirname(LOCAL_FILE), { recursive: true });
  await fs.writeFile(LOCAL_FILE, JSON.stringify(merged, null, 2), "utf8");
  return merged;
}

export function publicSettings(settings) {
  // What the public site needs at render time (no secrets live here today,
  // but keep one choke point so that never changes by accident).
  return clone(settings);
}
