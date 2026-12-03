"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import CalcIcon from "./CalcIcon";

export const RECENT_KEY = "numora-recent-v1";

// "Recently used" row on the homepage: the calculators this visitor opened
// most recently, remembered on the device only (localStorage — nothing
// leaves the browser, in keeping with the site's privacy promise). Renders
// nothing until the visitor has opened at least one calculator.
export default function RecentCalcs({ calcs }) {
  const [recent, setRecent] = useState([]);
  useEffect(() => {
    try {
      const slugs = JSON.parse(localStorage.getItem(RECENT_KEY) || "[]");
      const bySlug = new Map(calcs.map((c) => [c.slug, c]));
      setRecent(
        (Array.isArray(slugs) ? slugs : [])
          .map((s) => bySlug.get(s))
          .filter(Boolean)
          .slice(0, 6)
      );
    } catch {
      setRecent([]);
    }
  }, [calcs]);

  if (!recent.length) return null;
  return (
    <section className="section wrap" style={{ paddingTop: 40 }}>
      <div className="section-head">
        <h2>Recently used</h2>
        <div className="rule" />
      </div>
      <p className="section-sub">
        Your last calculators on this device — picked up where you left off.
      </p>
      <div className="recent-row">
        {recent.map((c) => (
          <Link key={c.slug} href={`/calculators/${c.slug}`} className="recent-chip">
            <span className="calc-icon">
              <CalcIcon slug={c.slug} size={16} />
            </span>
            {c.name}
          </Link>
        ))}
      </div>
    </section>
  );
}
