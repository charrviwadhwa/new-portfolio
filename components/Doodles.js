"use client";
import { useEffect, useRef, useState } from "react";

const shapes = {
  underline: ["0 0 300 20", "M4 13 C70 5 160 4 296 9 M40 17 C110 11 190 11 250 15"],
  arrow: ["0 0 120 90", "M6 14 C60 0 108 22 92 72 M76 60 L92 74 L104 54"],
  star: ["0 0 40 40", "M20 3 C21 14 26 19 37 20 C26 21 21 26 20 37 C19 26 14 21 3 20 C14 19 19 14 20 3Z"],
  laptop: ["0 0 48 48", "M11 13 C19 11 31 12 38 13 C39 19 39 26 38 31 C29 32 19 32 11 31 C10 25 10 19 11 13Z M5 37 C16 36 32 36 43 37 C41 40 39 41 36 41 L12 41 C9 41 7 40 5 37Z M20 18 L16 22 L20 26 M28 18 L32 22 L28 26", "M41 9 L45 5 M43 15 L47 14 M36 7 L37 2"],
  bulb: ["0 0 48 48", "M18 31 C17 26 11 24 12 17 C13 10 18 7 24 7 C31 7 36 12 35 19 C34 25 30 26 29 31 Z M19 36 L29 35 M21 41 L27 40 M21 19 L24 23 L27 19 M24 23 L24 31", "M39 9 L44 6 M40 19 L46 19 M9 9 L4 6"],
  rocket: ["0 0 48 48", "M17 28 C19 18 28 7 42 6 C42 19 33 29 21 32 Z M18 25 L9 26 L14 19 L22 18 M24 30 L23 39 L30 34 L31 27 M31 14 C35 13 36 19 32 20 C28 20 28 15 31 14Z", "M14 34 L7 41 M19 37 L16 43 M10 31 L4 34"],
};

// Draws itself when it scrolls into view
export default function Doodle({ type, className = "" }) {
  const ref = useRef(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setOn(true), { threshold: 0.5 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  const [box, d, rays] = shapes[type];
  return (
    <svg ref={ref} className={`doodle ${type} ${className}${on ? " on" : ""}`} viewBox={box} preserveAspectRatio={type === "underline" || type === "circle" ? "none" : "xMidYMid meet"} aria-hidden="true">
      <path d={d} pathLength="1" />
      {rays && <path className="rays" d={rays} />}
    </svg>
  );
}