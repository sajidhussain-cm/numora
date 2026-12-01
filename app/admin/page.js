import Link from "next/link";
import { getSettings } from "../../lib/settings";
import { CALCULATORS, CATEGORIES } from "../../lib/calculators";
import { GUIDES } from "../../lib/guides";

export const metadata = { title: "Admin — Dashboard" };

export default async function AdminDashboard() {
  const s = await getSettings();
  const enabled = CALCULATORS.filter(
    (c) => s.calculators[c.slug]?.enabled !== false
  ).length;
  const featured = CALCULATORS.filter(
    (c) => s.calculators[c.slug]?.featured && s.calculators[c.slug]?.enabled !== false
  ).length;
  return (
    <>
      <h1>Dashboard</h1>
      <p className="lede">
        Everything on the public site that can be changed without touching
        code lives here: the words, the announcement bar, which calculators
        are live, and the advertising ID.
      </p>
      <div className="admin-cards">
        <div className="admin-stat"><b>{CALCULATORS.length}</b><span>Calculators built</span></div>
        <div className="admin-stat"><b>{enabled}</b><span>Live on the site</span></div>
        <div className="admin-stat"><b>{featured}</b><span>Featured on home</span></div>
        <div className="admin-stat"><b>{GUIDES.length}</b><span>Guides published</span></div>
      </div>
      <div className="admin-panel">
        <h2>Site at a glance</h2>
        <table className="admin-table">
          <tbody>
            <tr><td style={{ width: 220, color: "var(--ink-soft)" }}>Site name</td><td>{s.siteName}</td></tr>
            <tr><td style={{ color: "var(--ink-soft)" }}>Tagline</td><td>{s.tagline}</td></tr>
            <tr><td style={{ color: "var(--ink-soft)" }}>Contact email</td><td className="mono">{s.contactEmail}</td></tr>
            <tr><td style={{ color: "var(--ink-soft)" }}>Announcement bar</td><td>{s.announcement?.enabled ? `On — “${s.announcement.text}”` : "Off"}</td></tr>
            <tr><td style={{ color: "var(--ink-soft)" }}>AdSense publisher ID</td><td className="mono">{s.adsensePublisherId || "Not set — ads are off"}</td></tr>
            <tr><td style={{ color: "var(--ink-soft)" }}>Categories</td><td>{CATEGORIES.map((c) => c.name).join(" · ")}</td></tr>
          </tbody>
        </table>
      </div>
      <div className="admin-panel">
        <h2>Common jobs</h2>
        <p style={{ margin: "0 0 10px" }}>
          <Link href="/admin/settings">Change the homepage headline or turn on the announcement bar →</Link>
        </p>
        <p style={{ margin: "0 0 10px" }}>
          <Link href="/admin/calculators">Hide a calculator or choose the homepage featured set →</Link>
        </p>
        <p style={{ margin: 0 }}>
          <Link href="/admin/settings">Add the AdSense publisher ID after approval →</Link>
        </p>
      </div>
      <div className="admin-panel">
        <h2>How saving works</h2>
        <p style={{ margin: 0, color: "var(--ink-soft)" }}>
          Settings are stored in <span className="mono">data/settings.json</span>{" "}
          on the server. On hosts with an ephemeral filesystem (a default
          Vercel deployment), edits last until the next redeploy; wiring the
          same settings document to a database row makes them permanent —
          see DEPLOY-RUNBOOK.md.
        </p>
      </div>
    </>
  );
}
