"use client";
import { useEffect, useState } from "react";

const items = ["work", "experience", "blog", "contact"];

export default function Nav() {
  const [active, setActive] = useState("");
  useEffect(() => {
    const onScroll = () => {
      let now = "";
      for (const id of items) if (document.getElementById(id).getBoundingClientRect().top < innerHeight * 0.45) now = id;
      setActive(now);
    };
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, []);
  return (
    <nav>
      <a className="logo" href="#top" aria-label="Back to top">c.</a>
      {items.map((id) => (
        <a key={id} href={"#" + id} className={active === id ? "active" : ""}>
          {id}
          <svg viewBox="0 0 60 8" preserveAspectRatio="none" aria-hidden="true"><path d="M2 5 Q12 1 22 5 T42 5 T58 4" pathLength="1" /></svg>
        </a>
      ))}
    </nav>
  );
}