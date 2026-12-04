"use client";
import { useState } from "react";
import Link from "next/link";
import LogoMark from "./LogoMark";
import ThemeToggle from "./ThemeToggle";

export default function Header({ siteName, tagline, calcCount }) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <header className="site-header">
      <div className="wrap">
        <div className="header-in">
          <Link href="/" className="logo" aria-label={siteName + " home"}>
            <LogoMark size={36} />
            <span className="logo-word">{siteName}</span>
          </Link>
          <nav className={"main-nav" + (open ? " open" : "")} aria-label="Main">
            <Link href="/calculators" onClick={close}>Calculators</Link>
            <Link href="/category/money" onClick={close}>Money</Link>
            <Link href="/category/health" onClick={close}>Health</Link>
            <Link href="/guides" onClick={close}>Guides</Link>
            <Link href="/about" onClick={close}>About</Link>
          </nav>
          <ThemeToggle />
          <Link href="/calculators" className="bar-cta">
            All {calcCount || 17} calculators
          </Link>
          <button
            className="nav-toggle"
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? "✕" : "☰"}
          </button>
        </div>
      </div>
    </header>
  );
}
