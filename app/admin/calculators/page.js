"use client";
import { useEffect, useState } from "react";
import { CALCULATORS, getCategory } from "../../../lib/calculators";

export default function AdminCalculatorsPage() {
  const [settings, setSettings] = useState(null);
  const [msg, setMsg] = useState(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    fetch("/api/admin/settings")
      .then((r) => r.json())
      .then((d) => setSettings(d.settings))
      .catch(() => setMsg({ kind: "err", text: "Could not load settings." }));
  }, []);

  if (!settings) return <p>Loading calculators…</p>;

  const toggle = (slug, key) =>
    setSettings((s) => ({
      ...s,
      calculators: {
        ...s.calculators,
        [slug]: { ...s.calculators[slug], [key]: !s.calculators[slug]?.[key] },
      },
    }));

  async function save() {
    setBusy(true);
    setMsg(null);
    const res = await fetch("/api/admin/settings", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ settings }),
    });
    setBusy(false);
    if (res.ok) {
      const d = await res.json();
      setSettings(d.settings);
      setMsg({ kind: "ok", text: "Saved. Disabled calculators return a 404 and leave the sitemap." });
    } else {
      setMsg({ kind: "err", text: "Save failed — you may have been signed out." });
    }
  }

  return (
    <>
      <h1>Calculators</h1>
      <p className="lede">
        Switch a calculator off to hide it everywhere — navigation, search,
        category pages and the sitemap — without deleting anything. Featured
        calculators appear in the homepage&apos;s “Most reached-for” row
        (four is the sweet spot).
      </p>
      <div className="admin-panel">
        <table className="admin-table">
          <thead>
            <tr><th>Calculator</th><th>Category</th><th>Live</th><th>Featured</th></tr>
          </thead>
          <tbody>
            {CALCULATORS.map((c) => {
              const st = settings.calculators[c.slug] || { enabled: true, featured: false };
              return (
                <tr key={c.slug}>
                  <td>
                    <strong>{c.name}</strong>
                    <div className="mono" style={{ fontSize: 12.5, color: "var(--ink-soft)" }}>/calculators/{c.slug}</div>
                  </td>
                  <td>{getCategory(c.category)?.name}</td>
                  <td>
                    <input type="checkbox" className="switch" checked={Boolean(st.enabled)}
                      onChange={() => toggle(c.slug, "enabled")} aria-label={`${c.name} live`} />
                  </td>
                  <td>
                    <input type="checkbox" className="switch" checked={Boolean(st.featured)}
                      onChange={() => toggle(c.slug, "featured")} aria-label={`${c.name} featured`} />
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <button className="admin-save" onClick={save} disabled={busy}>
        {busy ? "Saving…" : "Save calculator settings"}
      </button>
      {msg ? <span className={`admin-msg ${msg.kind}`}>{msg.text}</span> : null}
    </>
  );
}
