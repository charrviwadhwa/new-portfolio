"use client";
import { useState } from "react";
import { Reveal } from "./Motion";
import { achievements } from "../lib/content";

const groups = [
  ["Hackathon", "Hackathons", "Building against the clock, with a Top 15 and a finalist finish."],
  ["DSA", "DSA", "Problem solving on LeetCode, CodeChef and Codeforces."],
  ["Open source", "Open source", "Contributing, mentoring and volunteering in the community."],
];

export default function Achievements() {
  const [open, setOpen] = useState(null);
  return (
    <div className="accordion">
      {groups.map(([type, title, about]) => {
        const on = open === type;
        const id = "panel-" + title.replace(" ", "-");
        return (
          <Reveal key={type} className={"fold" + (on ? " open" : "")}>
            <button onClick={() => setOpen(on ? null : type)} aria-expanded={on} aria-controls={id}>
              <h3>{title}</h3><span>{about}</span><i aria-hidden="true">+</i>
            </button>
            <div className="panel" id={id} inert={!on}>
              <div>
                {achievements.filter(([t]) => t === type).map(([, name, highlight, detail, date, label, url]) => (
                  <div key={name} className="entry">
                    <div><h4>{name}</h4><small>{date}</small></div>
                    <p><b>{highlight}</b> · {detail}</p>
                    {url ? <a href={url} target="_blank" rel="noopener">{label} ↗</a> : <span />}
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        );
      })}
    </div>
  );
}