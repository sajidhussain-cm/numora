"use client";
import { useEffect } from "react";

// Homepage worked-example count-ups, as in the approved design: when a
// card's example chip ([data-countup]) scrolls into view, its first
// number counts up from zero and lands on the exact original text.
// Reduced-motion visitors simply see the finished text.
export default function CountUpFx() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!("IntersectionObserver" in window)) return;
    const els = document.querySelectorAll("[data-countup]");
    if (!els.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const en of entries) {
          if (!en.isIntersecting) continue;
          io.unobserve(en.target);
          animate(en.target);
        }
      },
      { threshold: 0.4 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return null;
}

function animate(el) {
  const txt = el.textContent;
  const m = txt.match(/[\d][\d,]*(\.\d+)?/);
  if (!m) return;
  const raw = m[0];
  const dec = raw.includes(".") ? raw.split(".")[1].length : 0;
  const target = parseFloat(raw.replace(/,/g, ""));
  if (!isFinite(target) || target === 0) return;
  const pre = txt.slice(0, m.index);
  const post = txt.slice(m.index + raw.length);
  let t0 = null;
  const dur = 1100;
  function frame(ts) {
    if (!t0) t0 = ts;
    const p = Math.min((ts - t0) / dur, 1);
    const e = 1 - Math.pow(1 - p, 3);
    const v = target * e;
    let s = dec ? v.toFixed(dec) : String(Math.round(v));
    const parts = s.split(".");
    parts[0] = Number(parts[0]).toLocaleString("en-US");
    el.textContent = pre + parts.join(".") + post;
    if (p < 1) requestAnimationFrame(frame);
    else el.textContent = txt;
  }
  requestAnimationFrame(frame);
}
