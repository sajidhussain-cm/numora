"use client";
import { useMemo, useState } from "react";
import {
  bmiCalc, calorieCalc, bodyFatCalc, fmtNum,
  lbToKg, ftInToCm,
} from "../../lib/calcMath";
import { NumField, Seg, Readout, num, inputError } from "../Fields";

export function BmiCalc() {
  const [units, setUnits] = useState("metric");
  const [weight, setWeight] = useState("70");
  const [heightCm, setHeightCm] = useState("175");
  const [lbs, setLbs] = useState("154");
  const [ft, setFt] = useState("5");
  const [inch, setInch] = useState("9");
  const kg = units === "metric" ? num(weight) : lbToKg(num(lbs));
  const cm = units === "metric" ? num(heightCm) : ftInToCm(num(ft), num(inch));
  const r = useMemo(
    () => (kg > 0 && cm > 0 ? bmiCalc({ weightKg: kg, heightCm: cm }) : null),
    [kg, cm]
  );
  const errors =
    units === "metric"
      ? {
          weight: inputError(weight, { label: "a weight", minExclusive: 0 }),
          height: inputError(heightCm, { label: "a height", minExclusive: 0 }),
        }
      : {
          weight: inputError(lbs, { label: "a weight", minExclusive: 0 }),
          ft: inputError(ft, { label: "the feet part of the height", min: 0, integer: true }),
          inch: inputError(inch, { label: "the inches part of the height", min: 0, max: 11.9 }),
        };
  const bmiInvalid = Object.values(errors).some(Boolean);
  const firstBmiError = Object.values(errors).find(Boolean);
  const bandGap = r
    ? kg < r.healthyMin
      ? `${fmtNum(r.healthyMin - kg, 1)} kg below the healthy band`
      : kg > r.healthyMax
        ? `${fmtNum(kg - r.healthyMax, 1)} kg above the healthy band`
        : "Inside the healthy band"
    : "";
  return (
    <>
      <div className="instrument">
        <div className="demo-head"><h3>Your BMI</h3><span>Updates live</span></div>
        <div className="field">
          <label>Units</label>
          <Seg
            ariaLabel="Unit system"
            value={units}
            onChange={setUnits}
            options={[
              { value: "metric", label: "Metric (kg / cm)" },
              { value: "imperial", label: "Imperial (lb / ft-in)" },
            ]}
          />
        </div>
        {units === "metric" ? (
          <div className="field-row">
            <NumField label="Weight" suffix="kg" value={weight} onChange={setWeight} min="0" error={errors.weight} />
            <NumField label="Height" suffix="cm" value={heightCm} onChange={setHeightCm} min="0" error={errors.height} />
          </div>
        ) : (
          <>
            <NumField label="Weight" suffix="lb" value={lbs} onChange={setLbs} min="0" error={errors.weight} />
            <div className="field-row">
              <NumField label="Height — feet" value={ft} onChange={setFt} min="0" step="1" error={errors.ft} />
              <NumField label="Height — inches" value={inch} onChange={setInch} min="0" step="0.5" error={errors.inch} />
            </div>
          </>
        )}
        <p style={{ color: "var(--ink-soft)", fontSize: 14, margin: 0 }}>
          Measure height without shoes. BMI is a screening number — the guide
          below explains where it misleads.
        </p>
      </div>
      {r && !bmiInvalid ? (
        <Readout
          title="Your BMI"
          headline={fmtNum(r.value, 1)}
          headlineLabel={r.category + " (WHO adult bands)"}
          rows={[
            ["Healthy band starts at", "18.5"],
            ["Healthy band ends at", "24.9"],
            ["Healthy weight for your height", `${fmtNum(r.healthyMin, 1)} – ${fmtNum(r.healthyMax, 1)} kg`],
            ["Where you sit", bandGap],
            ["Formula used", "weight (kg) ÷ height (m)²"],
          ]}
          note="BMI cannot distinguish muscle from fat. Very muscular people score high; the body-fat calculator gives the fuller picture."
        />
      ) : (
        <Readout title="Your BMI" headline="—" headlineLabel={firstBmiError || "Enter a weight and height above zero."} rows={[]} />
      )}
    </>
  );
}

const ACTIVITY = [
  { value: 1.2, label: "Sedentary — desk job, little exercise" },
  { value: 1.375, label: "Light — exercise 1–3 days a week" },
  { value: 1.55, label: "Moderate — exercise 3–5 days a week" },
  { value: 1.725, label: "Heavy — exercise 6–7 days a week" },
  { value: 1.9, label: "Athlete — physical job or twice-daily training" },
];

export function CalorieCalc() {
  const [sex, setSex] = useState("male");
  const [age, setAge] = useState("30");
  const [weight, setWeight] = useState("70");
  const [height, setHeight] = useState("175");
  const [activity, setActivity] = useState("1.2");
  const r = useMemo(
    () =>
      calorieCalc({
        sex,
        age: Math.min(120, Math.max(1, num(age, 30))),
        weightKg: Math.max(0, num(weight)),
        heightCm: Math.max(0, num(height)),
        activity: parseFloat(activity),
      }),
    [sex, age, weight, height, activity]
  );
  const calErrors = {
    age: inputError(age, { label: "an age", min: 1, max: 120, integer: true }),
    weight: inputError(weight, { label: "a weight", minExclusive: 0 }),
    height: inputError(height, { label: "a height", minExclusive: 0 }),
  };
  const calInvalid = Object.values(calErrors).some(Boolean);
  const firstCalError = Object.values(calErrors).find(Boolean);
  return (
    <>
      <div className="instrument">
        <div className="demo-head"><h3>Your calories</h3><span>Updates live</span></div>
        <div className="field">
          <label>Sex (the formula differs)</label>
          <Seg
            ariaLabel="Sex"
            value={sex}
            onChange={setSex}
            options={[
              { value: "male", label: "Male" },
              { value: "female", label: "Female" },
            ]}
          />
        </div>
        <div className="field-row">
          <NumField label="Age" suffix="years" value={age} onChange={setAge} min="1" step="1" error={calErrors.age} />
          <NumField label="Weight" suffix="kg" value={weight} onChange={setWeight} min="0" error={calErrors.weight} />
        </div>
        <NumField label="Height" suffix="cm" value={height} onChange={setHeight} min="0" error={calErrors.height} />
        <div className="field">
          <label>Activity level — be honest</label>
          <select
            value={activity}
            onChange={(e) => setActivity(e.target.value)}
            aria-label="Activity level"
            style={{
              width: "100%", font: "inherit", padding: "11px 13px",
              border: "1.5px solid var(--line-strong)", borderRadius: "var(--radius-sm)", background: "#fff",
            }}
          >
            {ACTIVITY.map((a) => (
              <option key={a.value} value={a.value}>{a.label}</option>
            ))}
          </select>
        </div>
      </div>
      <Readout
        placeholder={calInvalid}
        title="Your daily calories"
        headline={`${r.tdee.toLocaleString("en-US")} cal`}
        headlineLabel={calInvalid ? firstCalError : "to maintain your current weight (TDEE)"}
        rows={[
          ["BMR — burned at complete rest", `${r.bmr.toLocaleString("en-US")} cal`],
          ["To lose ~0.5 kg a week", `${Math.max(r.lose, 0).toLocaleString("en-US")} cal`],
          ["To gain ~0.5 kg a week", `${r.gain.toLocaleString("en-US")} cal`],
        ]}
        note="Mifflin–St Jeor equation — the estimate dietitians use most. Eat at the figure for 2–3 weeks and adjust by what your weight actually does."
      />
    </>
  );
}

export function BodyFatCalc() {
  const [sex, setSex] = useState("male");
  const [height, setHeight] = useState("175");
  const [neck, setNeck] = useState("38");
  const [waist, setWaist] = useState("85");
  const [hip, setHip] = useState("95");
  const r = useMemo(() => {
    const w = num(waist), n = num(neck), h = num(height), hp = num(hip);
    if (h <= 0 || n <= 0 || w <= n || (sex === "female" && (hp <= 0 || w + hp <= n)))
      return null;
    return bodyFatCalc({ sex, heightCm: h, neckCm: n, waistCm: w, hipCm: hp });
  }, [sex, height, neck, waist, hip]);
  const bfErrors = {
    height: inputError(height, { label: "a height", minExclusive: 0 }),
    neck: inputError(neck, { label: "a neck measurement", minExclusive: 0 }),
    waist:
      inputError(waist, { label: "a waist measurement", minExclusive: 0 }) ||
      (num(waist) > 0 && num(neck) > 0 && num(waist) <= num(neck)
        ? "The waist must be larger than the neck for this formula to work."
        : ""),
    hip: sex === "female" ? inputError(hip, { label: "a hip measurement", minExclusive: 0 }) : "",
  };
  const bfInvalid = Object.values(bfErrors).some(Boolean);
  const firstBfError = Object.values(bfErrors).find(Boolean);
  return (
    <>
      <div className="instrument">
        <div className="demo-head"><h3>Your body fat</h3><span>Updates live</span></div>
        <div className="field">
          <label>Sex (the formula differs)</label>
          <Seg
            ariaLabel="Sex"
            value={sex}
            onChange={setSex}
            options={[
              { value: "male", label: "Male" },
              { value: "female", label: "Female" },
            ]}
          />
        </div>
        <NumField label="Height" suffix="cm" value={height} onChange={setHeight} min="0" error={bfErrors.height} />
        <div className="field-row">
          <NumField label="Neck" suffix="cm, just below the larynx" value={neck} onChange={setNeck} min="0" error={bfErrors.neck} />
          <NumField label="Waist" suffix="cm, at the navel, relaxed" value={waist} onChange={setWaist} min="0" error={bfErrors.waist} />
        </div>
        {sex === "female" && (
          <NumField label="Hips" suffix="cm, at the widest point" value={hip} onChange={setHip} min="0" error={bfErrors.hip} />
        )}
        <p style={{ color: "var(--ink-soft)", fontSize: 14, margin: 0 }}>
          Tape snug and level, never pulled tight — a compressed measurement
          flatters the result and ruins your tracking.
        </p>
      </div>
      {r && !bfInvalid ? (
        <Readout
          title="Estimated body fat"
          headline={`${fmtNum(r.value, 1)}%`}
          headlineLabel={r.category + " range"}
          rows={[
            ["Method", "US Navy circumference"],
            ["Typical accuracy", "within ~3–4 points"],
          ]}
          note="An estimate for tracking your own trend — measure the same way, at the same time of day, and compare month to month."
        />
      ) : (
        <Readout
          title="Estimated body fat"
          headline="—"
          headlineLabel={firstBfError || "Check the measurements — the waist must exceed the neck for the formula to work."}
          rows={[]}
        />
      )}
    </>
  );
}
