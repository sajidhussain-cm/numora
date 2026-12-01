"use client";
import { useMemo, useState } from "react";
import {
  percentOf, whatPercent, percentChange,
  gpaCalc, weightedGradeCalc, finalGradeCalc, GRADE_POINTS,
  fmtNum,
} from "../../lib/calcMath";
import { NumField, Seg, Readout, num, inputError } from "../Fields";

export function PercentageCalc() {
  const [mode, setMode] = useState("of");
  const [a, setA] = useState("20");
  const [b, setB] = useState("150");
  const result = useMemo(() => {
    const x = num(a), y = num(b);
    if (mode === "of") return { headline: fmtNum(percentOf(x, y)), label: `${x}% of ${y}` };
    if (mode === "what") return { headline: fmtNum(whatPercent(x, y), 2) + "%", label: `${x} as a percentage of ${y}` };
    const c = percentChange(x, y);
    return {
      headline: (c > 0 ? "+" : "") + fmtNum(c) + "%",
      label: `change from ${x} to ${y}`,
    };
  }, [mode, a, b]);
  const labels =
    mode === "of"
      ? ["Percentage", "Of this number"]
      : mode === "what"
        ? ["The part", "The whole"]
        : ["Old value", "New value"];
  const pctErrors = {
    a: inputError(a, { label: "the first number" }),
    b:
      inputError(b, { label: "the second number" }) ||
      (a !== "" && mode === "what" && num(b) === 0 ? "The whole cannot be zero — a part of nothing has no percentage." : "") ||
      (a !== "" && mode === "change" && num(a) === 0 ? "The starting value cannot be zero — change from nothing has no percentage." : ""),
  };
  const pctInvalid = Boolean(pctErrors.a || pctErrors.b);
  const firstPctError = pctErrors.a || pctErrors.b;
  return (
    <>
      <div className="instrument">
        <div className="demo-head"><h3>Your percentage</h3><span>Updates live</span></div>
        <div className="field">
          <label>Which question are you asking?</label>
          <Seg
            ariaLabel="Percentage question type"
            value={mode}
            onChange={setMode}
            options={[
              { value: "of", label: "X% of Y" },
              { value: "what", label: "X is what % of Y" },
              { value: "change", label: "% change" },
            ]}
          />
        </div>
        <div className="field-row">
          <NumField label={labels[0]} value={a} onChange={setA} error={pctErrors.a} />
          <NumField label={labels[1]} value={b} onChange={setB} error={pctErrors.b} />
        </div>
        <p style={{ color: "var(--ink-soft)", fontSize: 14, margin: 0 }}>
          Picking the right shape is the whole skill — the guide below shows
          all three with the same numbers.
        </p>
      </div>
      <Readout
        placeholder={pctInvalid}
        title="Answer"
        headline={result.headline}
        headlineLabel={pctInvalid ? firstPctError : result.label}
        rows={[]}
        note="Percentage change is always measured against the starting value — a rise from 80 to 100 is +25%, and the fall back is −20%."
      />
    </>
  );
}

const GRADE_OPTIONS = Object.keys(GRADE_POINTS);

export function GpaCalc() {
  const [rows, setRows] = useState([
    { credits: "4", grade: "A" },
    { credits: "3", grade: "B" },
    { credits: "3", grade: "A-" },
  ]);
  const r = useMemo(
    () => gpaCalc(rows.map((row) => ({ credits: num(row.credits), grade: row.grade }))),
    [rows]
  );
  const set = (i, patch) =>
    setRows((prev) => prev.map((row, j) => (j === i ? { ...row, ...patch } : row)));
  const gpaError =
    rows.length === 0
      ? "Add at least one course to see the result."
      : rows
          .map((row, i) => {
            const e = inputError(row.credits, {
              label: `the credit hours for course ${i + 1}`,
              minExclusive: 0,
            });
            return e ? `Course ${i + 1}: ${e.charAt(0).toLowerCase() + e.slice(1)}` : "";
          })
          .find(Boolean) || "";
  const gpaInvalid = Boolean(gpaError);
  return (
    <>
      <div className="instrument">
        <div className="demo-head"><h3>Your GPA</h3><span>Updates live</span></div>
        <div className="course-row" style={{ fontWeight: 600, fontSize: 13.5, color: "var(--ink-soft)" }}>
          <span>Credit hours</span><span>Grade</span><span></span>
        </div>
        {rows.map((row, i) => (
          <div className="course-row" key={i}>
            <input
              type="number" min="0" step="0.5" value={row.credits}
              onChange={(e) => set(i, { credits: e.target.value })}
              aria-label={`Course ${i + 1} credit hours`}
              aria-invalid={inputError(row.credits, { label: "credits", minExclusive: 0 }) ? true : undefined}
            />
            <select
              value={row.grade}
              onChange={(e) => set(i, { grade: e.target.value })}
              aria-label={`Course ${i + 1} grade`}
            >
              {GRADE_OPTIONS.map((g) => (
                <option key={g} value={g}>{g} ({GRADE_POINTS[g].toFixed(1)})</option>
              ))}
            </select>
            <button
              type="button" className="row-del" aria-label={`Remove course ${i + 1}`}
              onClick={() => setRows((prev) => prev.filter((_, j) => j !== i))}
              disabled={rows.length <= 1}
            >×</button>
          </div>
        ))}
        {gpaError ? <p className="form-note" role="alert">{gpaError}</p> : null}
        <button
          type="button" className="add-row"
          onClick={() => setRows((prev) => [...prev, { credits: "3", grade: "B" }])}
        >
          + Add a course
        </button>
      </div>
      <Readout
        placeholder={gpaInvalid}
        title="Your GPA"
        headline={fmtNum(r.gpa)}
        headlineLabel={gpaInvalid ? gpaError : "on the standard 4.0 scale"}
        rows={[
          ["Total credit hours", fmtNum(r.totalCredits, 1)],
          ["Quality points", fmtNum(r.qualityPoints, 1)],
        ]}
        note="Weighted by credits — a grade in a 4-credit course moves your GPA four times as much as the same grade in a 1-credit course."
      />
    </>
  );
}

export function WeightedGradeCalc() {
  const [rows, setRows] = useState([
    { name: "Quizzes", score: "80", weight: "40" },
    { name: "Essays", score: "90", weight: "60" },
  ]);
  const r = useMemo(
    () =>
      weightedGradeCalc(
        rows.map((row) => ({ score: num(row.score), weight: num(row.weight) }))
      ),
    [rows]
  );
  const set = (i, patch) =>
    setRows((prev) => prev.map((row, j) => (j === i ? { ...row, ...patch } : row)));
  const wgInvalid =
    rows.length === 0 ||
    rows.some(
      (row) =>
        inputError(row.score, { label: "a score", min: 0, max: 100 }) ||
        inputError(row.weight, { label: "a weight", minExclusive: 0, max: 100 })
    );
  const wgError = wgInvalid
    ? "Enter a score and a weight above zero for every component to see the result."
    : "";
  return (
    <>
      <div className="instrument">
        <div className="demo-head"><h3>Your grade</h3><span>Updates live</span></div>
        {rows.map((row, i) => (
          <div key={i} style={{ marginBottom: 14 }}>
            <div className="field" style={{ marginBottom: 6 }}>
              <label>Component {i + 1}</label>
              <input
                type="text" value={row.name}
                onChange={(e) => set(i, { name: e.target.value })}
                aria-label={`Component ${i + 1} name`}
                style={{ fontFamily: "var(--font-body)" }}
              />
            </div>
            <div className="field-row">
              <NumField label="Your score" suffix="%" value={row.score} onChange={(v) => set(i, { score: v })} error={inputError(row.score, { label: "a score", min: 0, max: 100 })} />
              <NumField label="Its weight" suffix="% of the grade" value={row.weight} onChange={(v) => set(i, { weight: v })} error={inputError(row.weight, { label: "a weight", minExclusive: 0, max: 100 })} />
            </div>
            {rows.length > 1 && (
              <button type="button" className="row-del" style={{ width: "auto", padding: "0 12px" }}
                onClick={() => setRows((prev) => prev.filter((_, j) => j !== i))}>
                Remove
              </button>
            )}
          </div>
        ))}
        <button
          type="button" className="add-row"
          onClick={() => setRows((prev) => [...prev, { name: "", score: "", weight: "" }])}
        >
          + Add a component
        </button>
      </div>
      <Readout
        placeholder={wgInvalid}
        title="Current grade"
        headline={fmtNum(r.currentAverage, 1) + "%"}
        headlineLabel={wgInvalid ? wgError : "average across the work graded so far"}
        rows={[
          ["Grade already banked", fmtNum(r.earnedPctOfTotal, 1) + " points"],
          ["Weight accounted for", fmtNum(r.weightUsed, 0) + "% of the course"],
          ["Still in play", fmtNum(Math.max(0, 100 - r.weightUsed), 0) + "%"],
        ]}
        note="The banked figure is your floor: the final grade you would get even if everything remaining scored zero."
      />
    </>
  );
}

export function FinalGradeCalc() {
  const [current, setCurrent] = useState("88");
  const [completed, setCompleted] = useState("70");
  const [target, setTarget] = useState("85");
  const r = useMemo(
    () =>
      finalGradeCalc({
        currentPct: num(current),
        completedWeightPct: Math.min(99, Math.max(0, num(completed))),
        targetPct: num(target),
      }),
    [current, completed, target]
  );
  const verdict =
    r.status === "secured"
      ? "Already secured — even a zero on the final keeps you at or above target."
      : r.status === "unreachable"
        ? "Unreachable — no final score can get there. The maximum still possible is shown below."
        : "Possible — this is the score to aim for.";
  const fgErrors = {
    current: inputError(current, { label: "your current grade", min: 0, max: 100 }),
    completed: inputError(completed, { label: "the completed weight", min: 0, max: 99 }),
    target: inputError(target, { label: "a target grade", min: 0, max: 100 }),
  };
  const fgInvalid = Object.values(fgErrors).some(Boolean);
  const firstFgError = Object.values(fgErrors).find(Boolean);
  return (
    <>
      <div className="instrument">
        <div className="demo-head"><h3>Your target</h3><span>Updates live</span></div>
        <NumField label="Your current grade" suffix="%" value={current} onChange={setCurrent} min="0" max="100" error={fgErrors.current} />
        <NumField
          label="Grade already completed"
          hint="if the final is worth 30%, you have completed 70%"
          suffix="%"
          value={completed}
          onChange={setCompleted}
          min="0" max="99"
          error={fgErrors.completed}
        />
        <NumField label="Target course grade" suffix="%" value={target} onChange={setTarget} min="0" max="100" error={fgErrors.target} />
      </div>
      <Readout
        placeholder={fgInvalid}
        title="You need on the final"
        headline={
          r.status === "secured" ? "Nothing — it's safe" :
          r.status === "unreachable" ? "Over 100%" :
          fmtNum(r.needed, 1) + "%"
        }
        headlineLabel={fgInvalid ? firstFgError : verdict}
        rows={[
          ["Points already banked", fmtNum(r.banked, 1)],
          ["Weight riding on the final", fmtNum(r.remainingWeight, 0) + "%"],
          ["Best possible course grade", fmtNum(r.maxPossible, 1) + "%"],
        ]}
        note="Some courses also require a minimum exam score to pass, whatever the average says — check your syllabus."
      />
    </>
  );
}
