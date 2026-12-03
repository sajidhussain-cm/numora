"use client";
// Shared form primitives for every calculator instrument. Inputs are plain
// controlled fields; every calculator computes live — there is no
// "Calculate" button anywhere on Numora.
//
// Validation lives here too (QA finding H3): a field that is empty, negative
// where that makes no sense, or out of range produces an inline message via
// inputError(), and the calculator renders the neutral placeholder readout
// (headline "—") instead of a misleading $0.00.
import { useId, useState } from "react";
import { SITE_URL } from "../lib/site";

const cap = (s) => (s ? s.charAt(0).toUpperCase() + s.slice(1) : s);

// Returns "" when valid, otherwise the message to show under the field.
// `label` reads naturally in both slots: "Enter {label}…" / "{Label} must…".
export function inputError(
  value,
  { label = "this field", min, minExclusive, max, integer = false } = {}
) {
  if (value === "" || value === null || value === undefined)
    return `Enter ${label} to see the result.`;
  const n = Number(value);
  if (!Number.isFinite(n)) return `Enter numbers only for ${label}.`;
  if (integer && !Number.isInteger(n)) return `${cap(label)} must be a whole number.`;
  if (minExclusive !== undefined && n <= minExclusive)
    return `${cap(label)} must be above ${minExclusive}.`;
  if (min !== undefined && n < min) return `${cap(label)} cannot be less than ${min}.`;
  if (max !== undefined && n > max) return `${cap(label)} cannot be more than ${max}.`;
  return "";
}

export function NumField({ label, hint, value, onChange, step = "any", min, max, suffix, error }) {
  const errId = useId();
  return (
    <div className="field">
      <label>
        {label}
        {hint ? <span className="hint"> — {hint}</span> : null}
      </label>
      <div className="field-control">
        <input
          type="number"
          inputMode="decimal"
          step={step}
          min={min}
          max={max}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          aria-label={label}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errId : undefined}
        />
        {suffix ? <span className="field-unit">{suffix}</span> : null}
      </div>
      {error ? (
        <p className="field-error" id={errId} role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}

export function DateField({ label, value, onChange, error }) {
  const errId = useId();
  return (
    <div className="field">
      <label>{label}</label>
      <input
        type="date"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-label={label}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errId : undefined}
      />
      {error ? (
        <p className="field-error" id={errId} role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}

export function Seg({ options, value, onChange, ariaLabel }) {
  return (
    <div className="seg" role="tablist" aria-label={ariaLabel}>
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          role="tab"
          aria-selected={value === o.value}
          className={value === o.value ? "on" : ""}
          onClick={() => onChange(o.value)}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

// Copy-the-result affordance: puts the readout on the clipboard as plain
// text ("Loan Calculator — $483.58 per month · Total interest: … · via
// Numora") so a result can be pasted into a message, note or spreadsheet.
function CopyResult({ title, headline, headlineLabel, rows }) {
  const [copied, setCopied] = useState(false);
  async function copy() {
    const parts = [`${title} — ${headline}`];
    if (headlineLabel) parts.push(headlineLabel);
    if (rows && rows.length) {
      parts.push(rows.map(([k, v]) => `${k}: ${v}`).join(" · "));
    }
    parts.push(`Calculated with Numora — ${SITE_URL.replace("https://", "")}`);
    try {
      await navigator.clipboard.writeText(parts.join("\n"));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }
  return (
    <button type="button" className="copy-btn" onClick={copy} aria-live="polite">
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="9" y="9" width="11" height="11" rx="2" />
        <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
      </svg>
      {copied ? "Copied ✓" : "Copy result"}
    </button>
  );
}

export function Readout({ title, headline, headlineLabel, rows, note, placeholder = false }) {
  if (placeholder) {
    return (
      <div className="readout" aria-live="polite">
        <h2>{title}</h2>
        <div className="headline-num">—</div>
        {headlineLabel ? <div className="headline-label">{headlineLabel}</div> : null}
        <p className="note">
          Your result appears here as soon as the fields on the left are valid.
        </p>
      </div>
    );
  }
  return (
    <div className="readout" aria-live="polite">
      <h2>{title}</h2>
      <div className="headline-num">{headline}</div>
      {headlineLabel ? <div className="headline-label">{headlineLabel}</div> : null}
      {rows && rows.length ? (
        <dl>
          {rows.map(([k, v]) => (
            <div key={k} style={{ display: "contents" }}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
      ) : null}
      {note ? <p className="note">{note}</p> : null}
      <CopyResult title={title} headline={headline} headlineLabel={headlineLabel} rows={rows} />
    </div>
  );
}

// Parse a field's string state into a number, with a fallback for blanks.
export function num(v, fallback = 0) {
  const n = parseFloat(v);
  return Number.isFinite(n) ? n : fallback;
}
