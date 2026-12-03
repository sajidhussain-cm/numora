// Hand-drawn stroke icons for every calculator — one consistent set,
// drawn for Numora (24×24 grid, round caps, currentColor so the chip
// behind decides the colour). No icon font, no external set.
const P = {
  "loan-calculator": (
    <>
      <rect x="2.5" y="6" width="19" height="12" rx="2.5" />
      <circle cx="12" cy="12" r="2.6" />
      <path d="M6 9.2h.01M18 14.8h.01" strokeWidth="2.6" />
    </>
  ),
  "mortgage-calculator": (
    <>
      <path d="M4 11.2 12 4l8 7.2" />
      <path d="M6.2 9.6V20h11.6V9.6" />
      <path d="M10.2 20v-4.6h3.6V20" />
    </>
  ),
  "compound-interest-calculator": (
    <>
      <path d="M3.5 3.5v17h17" />
      <path d="M6.5 16.5c3.5-.6 4.8-2.4 6-5 .9-2 1.9-3.9 5-4.7" />
      <path d="M14.8 6.6h2.9v2.9" />
    </>
  ),
  "savings-goal-calculator": (
    <>
      <circle cx="12" cy="12" r="8.2" />
      <circle cx="12" cy="12" r="4.4" />
      <circle cx="12" cy="12" r="0.6" fill="currentColor" />
    </>
  ),
  "salary-calculator": (
    <>
      <path d="M3.5 7.5A2.5 2.5 0 0 1 6 5h12a2.5 2.5 0 0 1 2.5 2.5V17a2.5 2.5 0 0 1-2.5 2.5H6A2.5 2.5 0 0 1 3.5 17z" />
      <path d="M15.8 12.2h4.7v3.4h-4.7a1.7 1.7 0 0 1 0-3.4z" />
      <path d="M7 5v14" strokeDasharray="2.5 3" />
    </>
  ),
  "discount-calculator": (
    <>
      <path d="M4 4h7.2L20 12.8a2 2 0 0 1 0 2.8l-4.4 4.4a2 2 0 0 1-2.8 0L4 11.2z" />
      <circle cx="8.6" cy="8.6" r="1.5" />
    </>
  ),
  "tip-calculator": (
    <>
      <path d="M6 3.5h12V20l-2-1.4L14 20l-2-1.4L10 20l-2-1.4L6 20z" />
      <path d="M9.2 8h5.6M9.2 11.8h5.6" />
    </>
  ),
  "age-calculator": (
    <>
      <rect x="3.5" y="5.5" width="17" height="15" rx="2.5" />
      <path d="M3.5 10h17M8 3.5v4M16 3.5v4" />
      <path d="m12 13.2.9 1.8 2 .3-1.45 1.4.35 2-1.8-.95-1.8.95.35-2L9.1 15.3l2-.3z" fill="currentColor" stroke="none" />
    </>
  ),
  "days-between-dates-calculator": (
    <>
      <rect x="3.5" y="5.5" width="17" height="15" rx="2.5" />
      <path d="M3.5 10h17M8 3.5v4M16 3.5v4" />
      <path d="M7.5 16.2h6.2M11.6 14.2l2 2-2 2M16.5 16.2h.01" strokeWidth="2.2" />
    </>
  ),
  "date-calculator": (
    <>
      <rect x="3.5" y="5.5" width="17" height="15" rx="2.5" />
      <path d="M3.5 10h17M8 3.5v4M16 3.5v4" />
      <path d="M12 12.8v5M9.5 15.3h5" />
    </>
  ),
  "bmi-calculator": (
    <>
      <rect x="4" y="4" width="16" height="16" rx="3.5" />
      <path d="M8.2 12.6a4.4 4.4 0 0 1 7.6 0" />
      <path d="M12 12.4l2-2.4" />
      <path d="M8 16.8h8" strokeDasharray="2.2 2.6" />
    </>
  ),
  "calorie-calculator": (
    <>
      <path d="M12 3.5c.6 3.2-1.6 4.6-2.9 6.2C7.8 11.3 7 12.7 7 14.4A5 5 0 0 0 17 14.4c0-1.2-.5-2.3-1.1-3.3-.5 1-1.2 1.6-2.1 1.9.4-2.9-.3-6.6-1.8-9.5z" />
      <path d="M12 20.4a2.9 2.9 0 0 1-2.9-2.9c0-1.2.7-2.1 1.4-3 .5 0.8 1 1.3 1.5 1.6.5-.3 1-.8 1.4-1.6.7.9 1.5 1.8 1.5 3A2.9 2.9 0 0 1 12 20.4z" />
    </>
  ),
  "body-fat-calculator": (
    <>
      <path d="M4 15.5 15.5 4l5 5L9 20.5a2.1 2.1 0 0 1-3 0l-2-2a2.1 2.1 0 0 1 0-3z" />
      <path d="m8.2 13.4 1.6 1.6M11.2 10.4l1.6 1.6M14.2 7.4l1.6 1.6" />
    </>
  ),
  "percentage-calculator": (
    <>
      <circle cx="7.2" cy="7.2" r="2.7" />
      <circle cx="16.8" cy="16.8" r="2.7" />
      <path d="M17.5 5.5 6.5 18.5" />
    </>
  ),
  "gpa-calculator": (
    <>
      <path d="m12 5.5 10 4.5-10 4.5L2 10z" />
      <path d="M6.2 12.6V16c0 1.4 2.6 3 5.8 3s5.8-1.6 5.8-3v-3.4" />
      <path d="M22 10v5" />
    </>
  ),
  "weighted-grade-calculator": (
    <>
      <path d="M12 4v16M6.5 20h11" />
      <path d="M12 6.5 5.8 8.2M12 6.5l6.2 1.7" />
      <path d="M3.4 13.4 5.8 8.2l2.4 5.2a2.9 2.9 0 0 1-4.8 0zM15.8 13.4l2.4-5.2 2.4 5.2a2.9 2.9 0 0 1-4.8 0z" />
    </>
  ),
  "final-grade-calculator": (
    <>
      <rect x="5" y="3.5" width="14" height="17" rx="2" />
      <path d="M9 3.5a3 3 0 0 1 6 0" />
      <path d="m8.8 14.6 2.2 2.2 4.2-4.4" />
    </>
  ),
};

export default function CalcIcon({ slug, size = 23 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {P[slug] || P["percentage-calculator"]}
    </svg>
  );
}
