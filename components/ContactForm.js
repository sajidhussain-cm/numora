"use client";
import { useState } from "react";

// The contact form composes a pre-addressed email in the visitor's own
// mail app. Nothing is submitted to a server — consistent with the site's
// privacy architecture — and the page says exactly that.
export default function ContactForm({ email }) {
  const [name, setName] = useState("");
  const [topic, setTopic] = useState("A calculation looks wrong");
  const [message, setMessage] = useState("");
  const href = `mailto:${email}?subject=${encodeURIComponent(
    `[Numora] ${topic}`
  )}&body=${encodeURIComponent(
    `${message}\n\n— ${name || "A Numora visitor"}`
  )}`;
  const inputStyle = {
    width: "100%", font: "inherit", padding: "11px 13px",
    border: "1.5px solid var(--line-strong)", borderRadius: "var(--radius-sm)",
    background: "#fff",
  };
  return (
    <form onSubmit={(e) => e.preventDefault()}>
      <div className="field">
        <label>Your name (optional)</label>
        <input type="text" value={name} onChange={(e) => setName(e.target.value)} style={inputStyle} />
      </div>
      <div className="field">
        <label>What is it about?</label>
        <select value={topic} onChange={(e) => setTopic(e.target.value)} style={inputStyle}>
          <option>A calculation looks wrong</option>
          <option>A calculator I need is missing</option>
          <option>Something on the site is broken</option>
          <option>Advertising on Numora</option>
          <option>Something else</option>
        </select>
      </div>
      <div className="field">
        <label>Your message</label>
        <textarea
          rows={6} value={message} onChange={(e) => setMessage(e.target.value)}
          style={inputStyle}
          placeholder="If a result looks wrong, tell us the calculator, the numbers you entered, and what you expected — that is everything we need to check it."
        />
      </div>
      <a className="btn btn-ink" href={href}>
        Open in your email app
      </a>
      <p style={{ color: "var(--ink-soft)", fontSize: 14, marginTop: 12 }}>
        This button drafts the email in your own mail app — nothing is sent
        through this website, and nothing you type here is stored.
      </p>
    </form>
  );
}
