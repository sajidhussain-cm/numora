"use client";
import { useMemo, useState } from "react";
import {
  ageCalc, daysBetweenCalc, dateAddCalc, fmtInt,
} from "../../lib/calcMath";
import { DateField, NumField, Readout, num, inputError } from "../Fields";

const todayISO = () => new Date().toISOString().slice(0, 10);
const pretty = (iso) =>
  new Date(iso + "T00:00:00Z").toLocaleDateString("en-US", {
    weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "UTC",
  });

export function AgeCalc() {
  const [dob, setDob] = useState("1990-06-15");
  const [asOf, setAsOf] = useState(todayISO());
  const r = useMemo(() => (dob && asOf ? ageCalc({ dob, asOf }) : null), [dob, asOf]);
  const dobError = !dob ? "Enter a date of birth to see the result." : "";
  const asOfError =
    !asOf
      ? "Enter the date to calculate the age at."
      : dob && asOf < dob
        ? "This date must be after the date of birth."
        : "";
  return (
    <>
      <div className="instrument">
        <div className="demo-head"><h3>Your age</h3><span>Updates live</span></div>
        <DateField label="Date of birth" value={dob} onChange={setDob} error={dobError} />
        <DateField label="Age at this date" value={asOf} onChange={setAsOf} error={asOfError} />
        <p style={{ color: "var(--ink-soft)", fontSize: 14, margin: 0 }}>
          The second date is today by default — set it to any date that matters:
          a school cutoff, a retirement date, an application deadline.
        </p>
      </div>
      {r ? (
        <Readout
          title="Exact age"
          headline={`${r.years} yrs, ${r.months} mos, ${r.days} days`}
          headlineLabel={`born on a ${r.bornWeekday}`}
          rows={[
            ["Total days alive", fmtInt(r.totalDays)],
            ["Total weeks", fmtInt(r.totalWeeks)],
            ["Total months", fmtInt(r.totalMonths)],
            ["Next birthday", pretty(r.nextBirthday)],
            ["Days until it", fmtInt(r.daysToBirthday)],
            ["Turning", String(r.turningAge)],
          ]}
          note="29 February birthdays are observed on 1 March in common years — the convention most official forms use."
        />
      ) : (
        <Readout title="Exact age" headline="—" headlineLabel={asOfError || dobError || "The second date must be after the birth date."} rows={[]} />
      )}
    </>
  );
}

export function DaysBetweenCalc() {
  const [from, setFrom] = useState("2026-01-01");
  const [to, setTo] = useState("2026-12-31");
  const r = useMemo(
    () => (from && to ? daysBetweenCalc({ from, to }) : null),
    [from, to]
  );
  const fromError = !from ? "Enter a start date to see the result." : "";
  const toError =
    !to
      ? "Enter an end date to see the result."
      : from && to < from
        ? "The end date must be after the start date."
        : "";
  return (
    <>
      <div className="instrument">
        <div className="demo-head"><h3>Your dates</h3><span>Updates live</span></div>
        <DateField label="Start date" value={from} onChange={setFrom} error={fromError} />
        <DateField label="End date" value={to} onChange={setTo} error={toError} />
        <p style={{ color: "var(--ink-soft)", fontSize: 14, margin: 0 }}>
          The count is the standard date difference: from Monday to Tuesday is
          one day. For a count that includes both endpoints, add one.
        </p>
      </div>
      {r ? (
        <Readout
          title="Between the dates"
          headline={`${fmtInt(r.totalDays)} days`}
          headlineLabel={`${r.breakdown.years} years, ${r.breakdown.months} months, ${r.breakdown.days} days — read calendar-style`}
          rows={[
            ["Full weeks", fmtInt(r.weeks)],
            ["Plus extra days", fmtInt(r.remainderDays)],
            ["Working days (Mon–Fri)", fmtInt(r.weekdays)],
            ["Weekend days", fmtInt(r.weekendDays)],
          ]}
          note="Public holidays are not deducted — they differ by country. Subtract any that fall on weekdays inside your range."
        />
      ) : (
        <Readout title="Between the dates" headline="—" headlineLabel={toError || fromError || "The end date must be after the start date."} rows={[]} />
      )}
    </>
  );
}

export function DateCalc() {
  const [from, setFrom] = useState(todayISO());
  const [days, setDays] = useState("90");
  const r = useMemo(
    () => (from ? dateAddCalc({ from, days: Math.round(num(days)) }) : null),
    [from, days]
  );
  const fromError = !from ? "Enter a starting date to see the result." : "";
  const daysError = inputError(days, { label: "the number of days", integer: true });
  return (
    <>
      <div className="instrument">
        <div className="demo-head"><h3>Your date</h3><span>Updates live</span></div>
        <DateField label="Starting date" value={from} onChange={setFrom} error={fromError} />
        <NumField
          label="Days to add"
          hint="use a negative number to go backwards"
          value={days}
          onChange={setDays}
          step="1"
          error={daysError}
        />
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {[30, 60, 90, 180, 365].map((d) => (
            <button
              key={d}
              type="button"
              className="add-row"
              style={{ width: "auto" }}
              onClick={() => setDays(String(d))}
            >
              +{d} days
            </button>
          ))}
        </div>
      </div>
      {r && !daysError ? (
        <Readout
          title="The date is"
          headline={pretty(r.result).split(", ").slice(1).join(", ")}
          headlineLabel={`a ${r.weekday}`}
          rows={[
            ["Started from", pretty(from)],
            ["Moved", `${fmtInt(Math.round(num(days)))} days`],
          ]}
          note="Counted through real month lengths and leap years — no 30-day-month shortcuts."
        />
      ) : (
        <Readout title="The date is" headline="—" headlineLabel={daysError || fromError || "Pick a starting date."} rows={[]} />
      )}
    </>
  );
}
