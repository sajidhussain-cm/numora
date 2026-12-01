"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import CalcCard from "./CalcCard";

const FILLERS = [
  {
    href: "/contact",
    kicker: "Missing one?",
    title: "Request a calculator",
    text: "Tell us what you need to calculate — the most-asked-for tools get built first.",
    go: "Request it →",
  },
  {
    href: "/guides",
    kicker: "Go deeper",
    title: "Read the guides",
    text: "Compound interest, BMI and GPA explained properly, with the numbers worked in the open.",
    go: "Browse guides →",
  },
];

// Live search over the calculator catalogue — matches names, plain-language
// descriptions and the keywords people actually type ("emi", "how old am i").
export default function CalcSearch({ calcs }) {
  const [q, setQ] = useState("");
  const results = useMemo(() => {
    const needle = q.trim().toLowerCase();
    if (!needle) return calcs;
    return calcs.filter((c) =>
      [c.name, c.short, ...(c.keywords || [])]
        .join(" ")
        .toLowerCase()
        .includes(needle)
    );
  }, [q, calcs]);
  return (
    <>
      <div className="search-box" style={{ marginBottom: 26 }}>
        <input
          type="search"
          placeholder="Search calculators — try “emi”, “age”, “gpa”…"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          aria-label="Search calculators"
        />
      </div>
      {results.length ? (
        <div className="grid grid-3">
          {results.map((c) => (
            <CalcCard key={c.slug} calc={c} />
          ))}
          {/* Balance the final row of the full catalogue (17 cards) with
              useful tiles instead of empty slots (QA finding M7). */}
          {!q.trim() &&
            FILLERS.slice(0, (3 - (results.length % 3)) % 3).map((f) => (
              <Link key={f.href} href={f.href} className="calc-card">
                <span className="kicker">{f.kicker}</span>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
                <span className="go">{f.go}</span>
              </Link>
            ))}
        </div>
      ) : (
        <p style={{ color: "var(--ink-soft)" }}>
          No calculator matches “{q}” yet. It may be on the request list —
          suggestions are welcome on the contact page.
        </p>
      )}
    </>
  );
}
