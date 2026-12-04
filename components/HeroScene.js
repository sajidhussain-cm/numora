"use client";
import { useEffect, useState } from "react";

// The Playbook hero scene: a friendly calculator character with coins, a
// rising chart and a sun. All motion is CSS (globals.css animation layer);
// this component only counts the character's display 0 → 36 as the scene
// lands, exactly as in the approved design. Reduced-motion visitors get
// the finished number immediately.
export default function HeroScene() {
  const [disp, setDisp] = useState(36);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setDisp(0);
    let raf;
    let t0 = null;
    const timer = setTimeout(() => {
      const step = (ts) => {
        if (!t0) t0 = ts;
        const p = Math.min((ts - t0) / 900, 1);
        const e = 1 - Math.pow(1 - p, 3);
        setDisp(Math.round(36 * e));
        if (p < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    }, 650);
    return () => {
      clearTimeout(timer);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);
  return (
    <svg className="scene" viewBox="0 0 520 420" role="img" aria-label="A friendly calculator character with coins, a chart and a sun">
      <circle className="sun-disc" cx="440" cy="66" r="34" fill="#FFC93C" />
      <g className="sun-rays" stroke="#E8A90C" strokeWidth="6" strokeLinecap="round">
        <line x1="440" y1="8" x2="440" y2="20" /><line x1="440" y1="112" x2="440" y2="124" />
        <line x1="382" y1="66" x2="394" y2="66" /><line x1="486" y1="66" x2="498" y2="66" />
        <line x1="399" y1="25" x2="407" y2="33" /><line x1="473" y1="99" x2="481" y2="107" />
        <line x1="481" y1="25" x2="473" y2="33" /><line x1="407" y1="99" x2="399" y2="107" />
      </g>
      <path className="cloud-a" d="M30 96 q26 -20 52 0 q-26 12 -52 0Z" fill="#fff" />
      <path className="cloud-b" d="M392 168 q22 -16 44 0 q-22 10 -44 0Z" fill="#fff" />
      <g className="chart-card">
        <rect x="336" y="196" width="158" height="118" rx="18" fill="#fff" />
        <polyline className="chart-line" points="360,282 396,246 424,262 470,214" fill="none" stroke="#39C48D" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
        <circle className="chart-dot" cx="470" cy="214" r="8" fill="#FF6B4A" />
        <rect x="358" y="292" width="112" height="8" rx="4" fill="#DDEBFF" />
      </g>
      <g className="coins">
        <g className="coin-1">
          <circle cx="86" cy="238" r="34" fill="#FFC93C" stroke="#E8A90C" strokeWidth="5" />
          <text x="86" y="250" textAnchor="middle" fontFamily="var(--font-display), sans-serif" fontWeight="700" fontSize="30" fill="#173A5E">$</text>
        </g>
        <g className="coin-2">
          <circle cx="52" cy="300" r="22" fill="#FFC93C" stroke="#E8A90C" strokeWidth="4" />
          <text x="52" y="309" textAnchor="middle" fontFamily="var(--font-display), sans-serif" fontWeight="700" fontSize="19" fill="#173A5E">%</text>
        </g>
      </g>
      <g className="calc-char">
        <path d="M196 268 q-44 10 -52 44" fill="none" stroke="#173A5E" strokeWidth="13" strokeLinecap="round" />
        <path className="arm-wave" d="M322 268 q42 8 56 -22" fill="none" stroke="#173A5E" strokeWidth="13" strokeLinecap="round" />
        <rect x="188" y="96" width="150" height="216" rx="26" fill="#173A5E" />
        <rect x="208" y="118" width="110" height="46" rx="10" fill="#DFF3FF" />
        <text className="disp-num" x="308" y="151" textAnchor="end" fontFamily="var(--font-display), sans-serif" fontWeight="600" fontSize="25" fill="#173A5E">{disp}</text>
        <g className="eyes">
          <circle cx="228" cy="192" r="7" fill="#173A5E" />
          <circle cx="298" cy="192" r="7" fill="#173A5E" />
          <circle cx="230.5" cy="189.5" r="2.4" fill="#fff" /><circle cx="300.5" cy="189.5" r="2.4" fill="#fff" />
        </g>
        <path d="M246 210 q17 13 34 0" fill="none" stroke="#173A5E" strokeWidth="6" strokeLinecap="round" />
        <circle cx="216" cy="206" r="8" fill="#FFB59E" /><circle cx="310" cy="206" r="8" fill="#FFB59E" />
        <g fill="#fff">
          <circle cx="228" cy="248" r="10" /><circle cx="263" cy="248" r="10" /><circle className="btn-press" cx="298" cy="248" r="10" fill="#FFC93C" />
          <circle cx="228" cy="282" r="10" /><circle cx="263" cy="282" r="10" /><circle cx="298" cy="282" r="10" fill="#FF6B4A" />
        </g>
        <path d="M222 330 q-8 26 4 40 M304 330 q8 26 -4 40" fill="none" stroke="#173A5E" strokeWidth="13" strokeLinecap="round" />
      </g>
      <ellipse className="ground-shadow" cx="262" cy="392" rx="150" ry="13" fill="#CBE2FA" />
      <g transform="translate(398,34)"><path className="spark" d="M0 -9 L2.2 -2.2 L9 0 L2.2 2.2 L0 9 L-2.2 2.2 L-9 0 L-2.2 -2.2 Z" fill="#E8A90C" /></g>
      <g transform="translate(128,196)"><path className="spark s2" d="M0 -7 L1.8 -1.8 L7 0 L1.8 1.8 L0 7 L-1.8 1.8 L-7 0 L-1.8 -1.8 Z" fill="#FF6B4A" /></g>
      <g transform="translate(494,166)"><path className="spark s3" d="M0 -7 L1.8 -1.8 L7 0 L1.8 1.8 L0 7 L-1.8 1.8 L-7 0 L-1.8 -1.8 Z" fill="#39C48D" /></g>
    </svg>
  );
}
