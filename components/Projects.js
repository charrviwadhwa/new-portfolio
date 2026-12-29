"use client";
import { useState } from "react";
import { Reveal } from "./Motion";
import { projects } from "../lib/content";

const SHOW = 4; // cards shown before "View more"

const Links = ({ p }) => (
  <div className="actions">
    {p.site && <a href={p.site} target="_blank" rel="noopener">Live ↗</a>}
    {p.code && <a href={p.code} target="_blank" rel="noopener">GitHub ↗</a>}
  </div>
);

export default function Projects() {
  const [all, setAll] = useState(false);
  const hidden = projects.length - SHOW;
  return (
    <>
      <div className="featured">
        {(all ? projects : projects.slice(0, SHOW)).map((p, i) => (
          <Reveal key={p.name} className="feature">
            <div className={"cover c" + i % 6}>
              {p.image ? <img src={p.image} alt={p.name + " screenshot"} /> : <b>{p.mark}</b>}
            </div>
            <div className="body">
              <h3>{p.name}</h3>
              <p className="mono">{p.kind}{p.status && " · " + p.status}</p>
              <p>{p.text}</p><p className="tech">{p.tech.split(", ").join(" · ")}</p><Links p={p} />
            </div>
          </Reveal>
        ))}
      </div>
      {hidden > 0 && (
        <button className="more" onClick={() => setAll(!all)} aria-expanded={all}>
          {all ? "Show less ↑" : `View ${hidden} more ↓`}
        </button>
      )}
    </>
  );
}