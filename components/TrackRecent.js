"use client";
import { useEffect } from "react";
import { RECENT_KEY } from "./RecentCalcs";

// Records a calculator visit for the homepage "Recently used" row.
// Device-only memory: the list never leaves the visitor's browser.
export default function TrackRecent({ slug }) {
  useEffect(() => {
    try {
      const prev = JSON.parse(localStorage.getItem(RECENT_KEY) || "[]");
      const list = [slug, ...(Array.isArray(prev) ? prev : []).filter((s) => s !== slug)].slice(0, 6);
      localStorage.setItem(RECENT_KEY, JSON.stringify(list));
    } catch {
      /* storage unavailable (private mode) — the row simply stays hidden */
    }
  }, [slug]);
  return null;
}
