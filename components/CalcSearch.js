"use client";
import { useMemo, useState } from "react";
import CalcCard from "./CalcCard";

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
