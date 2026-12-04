"use client";
import { useEffect, useState } from "react";

// Dark-mode toggle for the header pill. The initial class is applied
// before paint by the inline script in app/layout.js; this button flips
// it and persists the choice on the device only (localStorage).
export default function ThemeToggle() {
  const [dark, setDark] = useState(false);
  useEffect(() => {
    setDark(document.documentElement.classList.contains("dark"));
  }, []);
  function toggle() {
    const next = !document.documentElement.classList.contains("dark");
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("numora_dark", JSON.stringify(next));
    } catch {
      /* private mode — the toggle still works for this visit */
    }
    setDark(next);
  }
  return (
    <button
      type="button"
      className="mode-btn"
      onClick={toggle}
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
      aria-pressed={dark}
    >
      {dark ? "☀" : "☾"}
    </button>
  );
}
