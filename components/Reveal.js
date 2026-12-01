"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Gentle rise-on-scroll for cards and sections (DESIGN.md motion rules):
// one short settle, nothing content-critical depends on it, and
// prefers-reduced-motion disables it entirely.
export default function Reveal({ children, className = "", delay = 0 }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);
    // Transform only — never opacity (QA finding M5): content must stay at
    // full contrast even before its scroll trigger fires.
    const tween = gsap.fromTo(
      el,
      { y: 14 },
      {
        y: 0,
        duration: 0.55,
        delay,
        ease: "power2.out",
        scrollTrigger: { trigger: el, start: "top 90%", once: true },
      }
    );
    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, [delay]);
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
