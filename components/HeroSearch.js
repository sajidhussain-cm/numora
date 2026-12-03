"use client";
import { useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import CalcIcon from "./CalcIcon";

// The hero search: one prominent box with live suggestions over the whole
// catalogue (calculators + long-form guides). Keyboard navigable —
// ArrowUp/Down to move, Enter to open, Escape to close.
export default function HeroSearch({ calcs, guides }) {
  const router = useRouter();
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const inputRef = useRef(null);

  const results = useMemo(() => {
    const needle = q.trim().toLowerCase();
    if (!needle) return [];
    const calcHits = calcs
      .filter((c) =>
        [c.name, c.short, c.categoryName, ...(c.keywords || [])]
          .join(" ")
          .toLowerCase()
          .includes(needle)
      )
      .slice(0, 6)
      .map((c) => ({
        kind: "calc",
        slug: c.slug,
        name: c.name,
        sub: c.categoryName,
        href: `/calculators/${c.slug}`,
      }));
    const guideHits = guides
      .filter((g) =>
        [g.title, g.description, g.category].join(" ").toLowerCase().includes(needle)
      )
      .slice(0, 2)
      .map((g) => ({
        kind: "guide",
        slug: g.slug,
        name: g.title,
        sub: "Guide",
        href: `/guides/${g.slug}`,
      }));
    return [...calcHits, ...guideHits];
  }, [q, calcs, guides]);

  const showList = open && q.trim().length > 0;

  function go(item) {
    if (!item) return;
    setOpen(false);
    router.push(item.href);
  }

  function onKeyDown(e) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setOpen(true);
      setActive((a) => Math.min(a + 1, results.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => Math.max(a - 1, -1));
    } else if (e.key === "Enter") {
      if (showList && results.length) {
        e.preventDefault();
        go(results[active] || results[0]);
      }
    } else if (e.key === "Escape") {
      setOpen(false);
      setActive(-1);
    }
  }

  return (
    <div className="hero-search">
      <span className="mag" aria-hidden="true">
        <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
          <circle cx="10.8" cy="10.8" r="6.8" />
          <path d="m16 16 5 5" />
        </svg>
      </span>
      <input
        ref={inputRef}
        type="search"
        role="combobox"
        aria-expanded={showList}
        aria-controls="hero-suggest"
        aria-label="Search calculators and guides"
        placeholder="Search calculators — try “emi”, “age”, “gpa”…"
        value={q}
        onChange={(e) => {
          setQ(e.target.value);
          setOpen(true);
          setActive(-1);
        }}
        onFocus={() => setOpen(true)}
        onBlur={() => setTimeout(() => setOpen(false), 120)}
        onKeyDown={onKeyDown}
      />
      {showList ? (
        <div className="suggest" id="hero-suggest" role="listbox">
          {results.length ? (
            results.map((r, i) => (
              <a
                key={r.kind + r.slug}
                href={r.href}
                role="option"
                aria-selected={i === active}
                className={i === active ? "on" : ""}
                onMouseDown={(e) => {
                  e.preventDefault();
                  go(r);
                }}
                onMouseEnter={() => setActive(i)}
              >
                <span className="s-icon">
                  {r.kind === "calc" ? (
                    <CalcIcon slug={r.slug} size={19} />
                  ) : (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z" />
                      <path d="M4 18V5.5M20 18H6.5A2.5 2.5 0 0 0 4 20.5" />
                    </svg>
                  )}
                </span>
                <span>
                  <span className="s-name">{r.name}</span>
                  <span className="s-cat">{r.sub}</span>
                </span>
              </a>
            ))
          ) : (
            <div className="s-empty">
              No calculator matches “{q}” yet — it may be on the request list.
            </div>
          )}
        </div>
      ) : null}
    </div>
  );
}
