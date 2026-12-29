"use client";
import { useEffect, useState } from "react";
import { me } from "../lib/content";

// Plain links: GitHub, LinkedIn and the light/dark switch
export default function Dock() {
  const [dark, setDark] = useState(false);
  useEffect(() => setDark(document.documentElement.dataset.theme === "dark"), []);
  const toggle = () => {
    const theme = dark ? "light" : "dark";
    const apply = () => (document.documentElement.dataset.theme = theme);
    document.startViewTransition ? document.startViewTransition(apply) : apply();
    setDark(!dark);
    try { localStorage.setItem("theme", theme); } catch {}
  };
  return (
    <div className="dock">
      {["GitHub", "LinkedIn"].map((name) => (
        <a key={name} href={me.links.find(([l]) => l === name)[1]} target="_blank" rel="noopener">{name}</a>
      ))}
      <button onClick={toggle} aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}>
        <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          {dark
            ? <><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M19 5l-1.5 1.5M6.5 17.5L5 19" /></>
            : <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z" />}
        </svg>
      </button>
    </div>
  );
}