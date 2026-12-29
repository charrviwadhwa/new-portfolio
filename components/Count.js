"use client";
import { useEffect, useRef, useState } from "react";

// Counts up when scrolled into view
export default function Count({ to, suffix = "" }) {
  const ref = useRef(null);
  const [n, setN] = useState(to);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf, start;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const step = (t) => {
        start ??= t;
        const k = Math.min((t - start) / 1400, 1);
        setN(to * (1 - (1 - k) ** 3));
        if (k < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    });
    io.observe(ref.current);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [to]);
  return <b ref={ref}>{Number.isInteger(to) ? Math.round(n).toLocaleString("en-IN") : n.toFixed(2)}{suffix}</b>;
}