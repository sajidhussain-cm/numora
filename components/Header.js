"use client";
import { useState } from "react";
import Link from "next/link";

export default function Header({ siteName, tagline }) {
  const [open, setOpen] = useState(false);
  const first = siteName?.charAt(0) || "N";
  return (
    <header className="site-header">
      <div className="wrap header-in">
        <Link href="/" className="logo" aria-label={siteName + " home"}>
          <span className="logo-tile">{first}</span>
          <span>
            <span className="logo-word">{siteName}</span>
            <span className="logo-sub">Calculators</span>
          </span>
        </Link>
        <button
          className="nav-toggle"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "Close" : "Menu"}
        </button>
        <nav className={"main-nav" + (open ? " open" : "")} aria-label="Main">
          <Link href="/calculators" onClick={() => setOpen(false)}>Calculators</Link>
          <Link href="/category/money" onClick={() => setOpen(false)}>Money</Link>
          <Link href="/category/dates-time" onClick={() => setOpen(false)}>Dates &amp; Time</Link>
          <Link href="/category/health" onClick={() => setOpen(false)}>Health</Link>
          <Link href="/category/study-numbers" onClick={() => setOpen(false)}>Study</Link>
          <Link href="/guides" onClick={() => setOpen(false)}>Guides</Link>
          <Link href="/about" onClick={() => setOpen(false)}>About</Link>
          <Link href="/calculators/loan-calculator" className="cta" onClick={() => setOpen(false)}>
            Try the loan calculator
          </Link>
        </nav>
      </div>
    </header>
  );
}
