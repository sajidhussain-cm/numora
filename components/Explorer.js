"use client";
import { useMemo, useRef, useState } from "react";
import Link from "next/link";
import CalcCard from "./CalcCard";

// The all-calculators explorer from the approved Playbook design: category
// tabs that re-filter the full grid in place (with the design's fade), and
// an A–Z index of every calculator under one toggle. Data arrives as
// serializable props from the homepage; CalcCard does the card rendering.
export default function Explorer({ calcs, categories }) {
  const [active, setActive] = useState("All");
  const [fading, setFading] = useState(false);
  const [azOpen, setAzOpen] = useState(false);
  const timer = useRef(null);

  const shown = useMemo(
    () => (active === "All" ? calcs : calcs.filter((c) => c.categoryName === active)),
    [active, calcs]
  );
  const azGroups = useMemo(() => {
    const groups = new Map();
    for (const c of [...calcs].sort((a, b) => a.name.localeCompare(b.name))) {
      const letter = c.name[0].toUpperCase();
      if (!groups.has(letter)) groups.set(letter, []);
      groups.get(letter).push(c);
    }
    return [...groups.entries()];
  }, [calcs]);

  function pick(name) {
    if (name === active) return;
    setFading(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      setActive(name);
      setFading(false);
    }, 190);
  }

  return (
    <div className="band-inner">
      <h2>Explore all {calcs.length}, one corner at a time</h2>
      <p className="band-sub">
        Tap a corner and the shelf rearranges itself — no page reload, no hunting.
      </p>
      <div className="tabs" role="tablist" aria-label="Filter calculators by category">
        {[{ name: "All", count: calcs.length }, ...categories].map((t) => (
          <button
            key={t.name}
            type="button"
            role="tab"
            aria-selected={active === t.name}
            className={"tab" + (active === t.name ? " on" : "")}
            onClick={() => pick(t.name)}
          >
            {t.name}
            <small>{t.count}</small>
          </button>
        ))}
      </div>
      <div className={"xgrid" + (fading ? " fading" : "")}>
        <div className="grid grid-4">
          {shown.map((c) => (
            <CalcCard key={c.slug} calc={c.calc} />
          ))}
        </div>
      </div>
      <div className="az-zone">
        <button
          type="button"
          className="az-toggle"
          aria-expanded={azOpen}
          onClick={() => setAzOpen((v) => !v)}
        >
          {azOpen ? "Close the A–Z index" : "Browse every calculator A–Z"}
        </button>
        {azOpen ? (
          <div className="az-grid">
            {azGroups.map(([letter, items]) => (
              <div className="az-g" key={letter}>
                <b>{letter}</b>
                {items.map((c) => (
                  <Link key={c.slug} href={`/calculators/${c.slug}`}>
                    {c.name}
                  </Link>
                ))}
              </div>
            ))}
          </div>
        ) : null}
      </div>
    </div>
  );
}
