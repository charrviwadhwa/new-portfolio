"use client";
import { useState } from "react";
import { projects } from "../lib/content";

export default function Projects() {
  const [all, setAll] = useState(false);
  return (
    <>
      <div className="grid">
        {(all ? projects : projects.slice(0, 3)).map((p, i) => (
          <article key={p.name} className="card">
            <div className={"cover c" + i}><b>{p.mark}</b></div>
            <div className="body">
              <h3>{p.name}</h3>
              <p className="mono">{p.kind.split(" · ")[0]}{p.status && " · " + p.status}</p>
              <p className="desc">{p.text}</p>
              <div className="actions">
                {p.site && <a href={p.site} target="_blank" rel="noopener">Live ↗</a>}
                {p.code && <a href={p.code} target="_blank" rel="noopener">GitHub ↗</a>}
              </div>
            </div>
          </article>
        ))}
      </div>
      <button className="more" onClick={() => setAll(!all)} aria-expanded={all}>{all ? "Show less ↑" : `View ${projects.length - 3} more ↓`}</button>
    </>
  );
}