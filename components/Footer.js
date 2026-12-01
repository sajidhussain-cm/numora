import Link from "next/link";
import { CATEGORIES, calculatorsInCategory } from "../lib/calculators";

export default function Footer({ settings }) {
  const enabled = (slug) =>
    settings?.calculators?.[slug]?.enabled !== false;
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-in">
          <div>
            <span className="logo" aria-hidden="true">
              <span className="logo-tile">{settings.siteName?.charAt(0) || "N"}</span>
              <span>
                <span className="logo-word">{settings.siteName}</span>
                <span className="logo-sub">Calculators</span>
              </span>
            </span>
            <p className="footer-note">{settings.footerNote}</p>
            <p className="footer-note" style={{ marginTop: 10 }}>
              {settings.tagline}. Free forever — no sign-up, no uploads, no
              tracking of your numbers.
            </p>
          </div>
          {CATEGORIES.slice(0, 2).map((cat) => (
            <div key={cat.slug}>
              <h4>{cat.name}</h4>
              {calculatorsInCategory(cat.slug)
                .filter((c) => enabled(c.slug))
                .slice(0, 6)
                .map((c) => (
                  <Link key={c.slug} href={`/calculators/${c.slug}`}>
                    {c.name}
                  </Link>
                ))}
            </div>
          ))}
          <div>
            <h4>Site</h4>
            <Link href="/calculators">All calculators</Link>
            <Link href="/guides">Guides</Link>
            <Link href="/about">About</Link>
            <Link href="/contact">Contact</Link>
            <Link href="/privacy-policy">Privacy Policy</Link>
            <Link href="/terms">Terms of Use</Link>
          </div>
        </div>
        <div className="footer-base">
          <span>
            © {new Date().getFullYear()} {settings.siteName}. Results are
            estimates for planning and learning — not financial, medical or
            academic advice.
          </span>
          <span>Made to be checked, not just trusted.</span>
        </div>
      </div>
    </footer>
  );
}
