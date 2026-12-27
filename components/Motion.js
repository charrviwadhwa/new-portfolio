"use client";
import { useEffect, useRef, useState } from "react";
import Lenis from "lenis";

export function SmoothScroll() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ autoRaf: true, anchors: true });
    return () => lenis.destroy();
  }, []);
  return null;
}

function useInView() {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (setSeen(true), io.disconnect()), { threshold: 0.1 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  return [ref, seen ? " in" : ""];
}

export function Reveal({ children, className = "" }) {
  const [ref, state] = useInView();
  return <div ref={ref} className={"reveal " + className + state}>{children}</div>;
}

// Words slide up from behind a mask
export function Heading({ as: Tag = "h2", text }) {
  const [ref, state] = useInView();
  return (
    <Tag ref={ref} className={"heading" + state} aria-label={text}>
      {text.split(" ").map((w, i) => (
        <span key={i} aria-hidden="true">
          <span className="mask"><span style={{ transitionDelay: i * 70 + "ms" }}>{w}</span></span>{" "}
        </span>
      ))}
    </Tag>
  );
}