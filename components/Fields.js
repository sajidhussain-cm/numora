"use client";
// Shared form primitives for every calculator instrument. Inputs are plain
// controlled fields; every calculator computes live — there is no
// "Calculate" button anywhere on Numora.

export function NumField({ label, hint, value, onChange, step = "any", min, max, suffix }) {
  return (
    <div className="field">
      <label>
        {label}
        {hint ? <span className="hint"> — {hint}</span> : null}
      </label>
      <input
        type="number"
        inputMode="decimal"
        step={step}
        min={min}
        max={max}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-label={label}
      />
      {suffix ? <span className="hint">{suffix}</span> : null}
    </div>
  );
}

export function DateField({ label, value, onChange }) {
  return (
    <div className="field">
      <label>{label}</label>
      <input
        type="date"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-label={label}
      />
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

export function Readout({ title, headline, headlineLabel, rows, note }) {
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
    </div>
  );
}

// Parse a field's string state into a number, with a fallback for blanks.
export function num(v, fallback = 0) {
  const n = parseFloat(v);
  return Number.isFinite(n) ? n : fallback;
}
