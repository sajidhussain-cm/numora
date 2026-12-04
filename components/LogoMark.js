// The Numora mark — "Playbook": a friendly calculator on a sunny disc —
// navy calculator body, white display, white keypad dots. Used in the
// header, footer, admin sidebar and (as geometry) the favicon set.
export default function LogoMark({ size = 40 }) {
  return (
    <svg
      className="logo-mark"
      width={size}
      height={size}
      viewBox="0 0 64 64"
      aria-hidden="true"
      focusable="false"
    >
      <circle cx="32" cy="32" r="30" fill="#FFC93C" />
      <rect x="19" y="13" width="26" height="38" rx="6" fill="#173A5E" />
      <rect x="24" y="18" width="16" height="7" rx="2" fill="#fff" />
      <g fill="#fff">
        <circle cx="26" cy="32" r="2.2" />
        <circle cx="32" cy="32" r="2.2" />
        <circle cx="38" cy="32" r="2.2" />
        <circle cx="26" cy="39" r="2.2" />
        <circle cx="32" cy="39" r="2.2" />
        <circle cx="38" cy="39" r="2.2" />
      </g>
    </svg>
  );
}
