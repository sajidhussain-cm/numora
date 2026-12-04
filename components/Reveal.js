"use client";
import { useEffect, useRef } from "react";

// Gentle rise-on-scroll for cards and sections, Playbook style: a short
// transform-only settle driven by IntersectionObserver + CSS (no JS
// animation library). Transform only — never opacity — so content stays
// at full contrast even before its trigger fires (standing QA rule), and
// prefers-reduced-motion disables it entirely.
export default function Reveal({ children, className = "", delay = 0 }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!("IntersectionObserver" in window)) return;
    el.classList.add("rv");
    const io = new IntersectionObserver(
      (entries) => {
        for (const en of entries) {
          if (!en.isIntersecting) continue;
          el.classList.add("in");
          io.disconnect();
          setTimeout(() => {
            el.classList.remove("rv", "in");
            el.style.transitionDelay = "";
          }, 1100);
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );
    io.observe(el);
    // Safety: never leave anything sitting in its pre-reveal offset.
    const safety = setTimeout(() => el.classList.add("in"), 3000);
    return () => {
      io.disconnect();
      clearTimeout(safety);
    };
  }, []);
  return (
    <div ref={ref} className={className} style={delay ? { transitionDelay: `${delay}ms` } : undefined}>
      {children}
    </div>
  );
}
