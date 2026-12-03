// The Numora mark: three rising bars whose tops trace an N — growth and
// the brand initial in one gesture. Amber on midnight. Used in the header,
// footer, admin sidebar and (as geometry) the favicon set.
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
      <rect width="64" height="64" rx="14" fill="#0A0F1E" />
      <rect x="13" y="36" width="9" height="15" rx="2" fill="#F6A21E" />
      <rect x="27.5" y="27" width="9" height="24" rx="2" fill="#F6A21E" />
      <rect x="42" y="16" width="9" height="35" rx="2" fill="#FFB224" />
      <path
        d="M17.5 31.5 32 22.5 46.5 11.5"
        fill="none"
        stroke="#FAF5EB"
        strokeWidth="3.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="46.5" cy="11.5" r="3.1" fill="#FAF5EB" />
    </svg>
  );
}
