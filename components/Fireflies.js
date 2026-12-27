"use client";
import { useEffect, useRef } from "react";

const rnd = (a, b) => a + Math.random() * (b - a);

export default function Fireflies({ children }) {
  const box = useRef(null), canvas = useRef(null);
  useEffect(() => {
    const el = box.current, cv = canvas.current, g = cv.getContext("2d");
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let W = 0, H = 0, raf = 0, mouse = null, flies = [];

    // one pre-drawn glow, reused for every firefly (keeps it smooth)
    const glow = document.createElement("canvas");
    glow.width = glow.height = 64;
    const gg = glow.getContext("2d"), grad = gg.createRadialGradient(32, 32, 0, 32, 32, 32);
    grad.addColorStop(0, "rgba(255,255,225,1)");
    grad.addColorStop(0.12, "rgba(220,245,138,.85)");
    grad.addColorStop(0.45, "rgba(220,245,138,.14)");
    grad.addColorStop(1, "rgba(220,245,138,0)");
    gg.fillStyle = grad; gg.fillRect(0, 0, 64, 64);

    const RADIUS = 260;     // cursor reach in px
    const MAX_SPEED = 1.3;  // px per frame at 60fps
    let last = 0;

    const oval = (x, y, rx, ry, angle, color) => { g.fillStyle = color; g.beginPath(); g.ellipse(x, y, rx, ry, angle, 0, Math.PI * 2); g.fill(); };

    const firefly = (f, t) => {
      const light = 0.7 + 0.3 * Math.sin(t * 0.0012 + f.p * 5);
      const flap = Math.sin(t * 0.015 + f.p); // wing beat
      const bob = Math.sin(t * 0.0045 + f.p) * 3; // rises and dips while flying
      g.save(); g.translate(f.px, f.py + bob); g.rotate(f.tilt); g.scale(f.size, f.size);
      g.globalAlpha = light; g.drawImage(glow, -22, -17, 44, 44); g.globalAlpha = 1;
      for (const side of [-1, 1]) {
        g.save(); g.translate(side * 2.5, -1); g.rotate(side * (-0.45 + flap * 0.65));
        oval(side * 6.5, -1, 7.5, 3.8, 0, "rgba(225,236,255,.7)"); // wing
        g.restore();
      }
      g.globalAlpha = 0.6 + light * 0.4; oval(0, 4, 4.4, 5, 0, "#f4ff9c"); g.globalAlpha = 1; // glowing tail
      oval(0, -2.5, 4, 3.8, 0, "#a9ae6c"); // head
      g.restore();
    };

    // swaying grass along the bottom
    let blades = [];
    const grass = (t) => {
      for (const b of blades) {
        const sway = Math.sin(t * 0.0011 + b.x * 0.018) * b.h * 0.14 + b.lean;
        g.fillStyle = b.color;
        g.beginPath(); g.moveTo(b.x - b.w, H);
        g.quadraticCurveTo(b.x - b.w * 0.3, H - b.h * 0.6, b.x + sway, H - b.h);
        g.quadraticCurveTo(b.x + b.w * 0.6, H - b.h * 0.55, b.x + b.w, H);
        g.fill();
      }
    };

    const draw = (t) => {
      const step = Math.min((t - last) / 16.7 || 1, 2); // same speed on every screen
      last = t;
      g.clearRect(0, 0, W, H);
      grass(t);
      for (const f of flies) {
        const hx = f.x * W, hy = f.y * H;
        // calm idle float around its own spot
        let tx = hx + Math.sin(t * f.s + f.p) * 16;
        let ty = hy + Math.sin(t * f.s * 0.6 + f.p * 2) * 9;
        // only fireflies that live near the cursor come closer
        if (mouse) {
          const dx = mouse.x - hx, dy = mouse.y - hy, d = Math.hypot(dx, dy);
          if (d < RADIUS) {
            const pull = (1 - d / RADIUS) ** 0.35 * 0.9; // stops short, so they never pile up
            tx += dx * pull; ty += dy * pull;
          }
        }
        if (f.px === undefined) { f.px = tx; f.py = ty; }
        // ease towards the target with no momentum, so nothing overshoots or circles
        let mx = (tx - f.px) * 0.025, my = (ty - f.py) * 0.025;
        const speed = Math.hypot(mx, my);
        if (speed > MAX_SPEED) { mx *= MAX_SPEED / speed; my *= MAX_SPEED / speed; }
        f.px += mx * step; f.py += my * step;
        f.tilt += (Math.max(-0.6, Math.min(0.6, mx * 0.6)) - f.tilt) * 0.06; // lean into the flight
        firefly(f, t);
      }
    };
    const loop = (t) => { draw(t); raf = requestAnimationFrame(loop); };
    const size = () => {
      const d = Math.min(devicePixelRatio || 1, 2);
      W = el.clientWidth; H = el.clientHeight; cv.width = W * d; cv.height = H * d;
      g.setTransform(d, 0, 0, d, 0, 0);
      const n = Math.min(55, Math.max(18, Math.round(W / 26)));
      // more of them near the bottom
      flies = Array.from({ length: n }, (_, i) => ({ x: (i + Math.random()) / n, y: 1 - Math.random() ** 1.6 * 0.6, s: rnd(0.00015, 0.00035), p: rnd(0, 7), size: rnd(0.7, 1), tilt: 0 }));
      const colors = ["#1f3d26", "#2b5231", "#3b6b3c"];
      blades = Array.from({ length: Math.round(W / 6) }, (_, i) => ({ x: i * 6 + rnd(-3, 3), h: rnd(18, 58), w: rnd(2, 4), lean: rnd(-8, 8), color: colors[Math.floor(rnd(0, 3))] }));
      draw(0);
    };
    const move = (e) => { const r = el.getBoundingClientRect(); mouse = { x: e.clientX - r.left, y: e.clientY - r.top }; };
    const leave = () => { mouse = null; };

    const ro = new ResizeObserver(size); ro.observe(el);
    const io = new IntersectionObserver(([e]) => { cancelAnimationFrame(raf); if (e.isIntersecting && !calm) raf = requestAnimationFrame(loop); });
    io.observe(el);
    el.addEventListener("pointermove", move); el.addEventListener("pointerdown", move); el.addEventListener("pointerleave", leave);
    return () => { ro.disconnect(); io.disconnect(); cancelAnimationFrame(raf); el.removeEventListener("pointermove", move); el.removeEventListener("pointerdown", move); el.removeEventListener("pointerleave", leave); };
  }, []);

  return (
    <div className="night" ref={box}>
      <canvas ref={canvas} aria-hidden="true" />
      {children}
    </div>
  );
}