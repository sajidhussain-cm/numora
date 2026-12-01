"use client";
import { useEffect, useState } from "react";

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState(null);
  const [msg, setMsg] = useState(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    fetch("/api/admin/settings")
      .then((r) => r.json())
      .then((d) => setSettings(d.settings))
      .catch(() => setMsg({ kind: "err", text: "Could not load settings." }));
  }, []);

  if (!settings) return <p>Loading settings…</p>;

  const set = (key, value) => setSettings((s) => ({ ...s, [key]: value }));
  const setAnn = (key, value) =>
    setSettings((s) => ({ ...s, announcement: { ...s.announcement, [key]: value } }));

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
      setMsg({ kind: "ok", text: "Saved. The public site now uses these settings." });
    } else {
      setMsg({ kind: "err", text: "Save failed — you may have been signed out." });
    }
  }

  const text = (label, key, hint) => (
    <div className="field">
      <label>{label}{hint ? <span className="hint"> — {hint}</span> : null}</label>
      <input type="text" value={settings[key] || ""} onChange={(e) => set(key, e.target.value)} />
    </div>
  );
  const area = (label, key, rows = 3) => (
    <div className="field">
      <label>{label}</label>
      <textarea rows={rows} value={settings[key] || ""} onChange={(e) => set(key, e.target.value)}
        style={{ width: "100%", padding: "11px 13px", border: "1.5px solid var(--line-strong)", borderRadius: "var(--radius-sm)" }} />
    </div>
  );

  return (
    <>
      <h1>Site settings</h1>
      <p className="lede">Brand text, homepage copy and the switches the public site reads on every page.</p>

      <div className="admin-panel">
        <h2>Brand</h2>
        {text("Site name", "siteName")}
        {text("Tagline", "tagline")}
        {area("Site description (search engines & shares)", "description", 2)}
        {text("Contact email", "contactEmail")}
        {area("Footer note", "footerNote", 2)}
      </div>

      <div className="admin-panel">
        <h2>Homepage hero</h2>
        {text("Headline, first part", "heroHeadline", "the part before the amber accent")}
        {text("Headline, accent part", "heroAccent", "shown underlined in amber")}
        {area("Subtext under the headline", "heroSubtext", 3)}
      </div>

      <div className="admin-panel">
        <h2>Announcement bar</h2>
        <div className="field">
          <label>
            <input
              type="checkbox"
              checked={Boolean(settings.announcement?.enabled)}
              onChange={(e) => setAnn("enabled", e.target.checked)}
              style={{ width: "auto", marginRight: 8 }}
            />
            Show the amber bar at the very top of every page
          </label>
        </div>
        <div className="field">
          <label>Bar text</label>
          <input
            type="text"
            value={settings.announcement?.text || ""}
            onChange={(e) => setAnn("text", e.target.value)}
            placeholder="e.g. New: the Savings Goal Calculator is live"
          />
        </div>
      </div>

      <div className="admin-panel">
        <h2>Advertising</h2>
        <div className="field">
          <label>
            Google AdSense publisher ID
            <span className="hint"> — looks like ca-pub-1234567890123456. Leave empty to keep ads off. Paste it here after the AdSense account is approved for this site; the ad script loads automatically from the next page view.</span>
          </label>
          <input
            type="text"
            value={settings.adsensePublisherId || ""}
            onChange={(e) => set("adsensePublisherId", e.target.value.trim())}
            placeholder="ca-pub-…"
          />
        </div>
      </div>

      <button className="admin-save" onClick={save} disabled={busy}>
        {busy ? "Saving…" : "Save settings"}
      </button>
      {msg ? <span className={`admin-msg ${msg.kind}`}>{msg.text}</span> : null}
    </>
  );
}
