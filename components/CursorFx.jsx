"use client";
import { useEffect, useRef } from "react";

const TILT = ".card, .product, .step, .fact, .shot, .garage-item, .cockpit"; // what tilts towards the cursor
const MAX_TILT = 7; // degrees

/** Soft glow that follows the cursor, and cards that tilt towards it.
    Only runs with a real mouse, and stays off when the visitor prefers reduced motion. */
export default function CursorFx() {
  const glow = useRef(null);

  useEffect(() => {
    const ok = window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    if (!ok.matches) return;

    const target = { x: 0, y: 0 }, at = { x: 0, y: 0 };
    let raf = 0, started = false, card = null;

    // the glow trails a little behind the cursor, and stops running once it catches up
    const frame = () => {
      at.x += (target.x - at.x) * 0.14;
      at.y += (target.y - at.y) * 0.14;
      glow.current.style.transform = `translate3d(${at.x}px, ${at.y}px, 0)`;
      raf = Math.abs(target.x - at.x) + Math.abs(target.y - at.y) > 0.5 ? requestAnimationFrame(frame) : 0;
    };

    const release = () => {
      if (!card) return;
      card.classList.remove("tilting");
      ["--rx", "--ry"].forEach(v => card.style.removeProperty(v));
      card = null;
    };

    const move = e => {
      if (e.pointerType !== "mouse") return;
      target.x = e.clientX; target.y = e.clientY;
      if (!started) { started = true; at.x = target.x; at.y = target.y; glow.current.classList.add("on"); }
      if (!raf) raf = requestAnimationFrame(frame);

      const el = e.target.closest?.(TILT);
      if (el !== card) { release(); card = el; card?.classList.add("tilting"); }
      if (!card) return;
      const r = card.getBoundingClientRect();
      const px = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
      const py = Math.min(1, Math.max(0, (e.clientY - r.top) / r.height));
      card.style.setProperty("--rx", `${(0.5 - py) * MAX_TILT}deg`);
      card.style.setProperty("--ry", `${(px - 0.5) * MAX_TILT}deg`);
      card.style.setProperty("--mx", `${px * 100}%`);
      card.style.setProperty("--my", `${py * 100}%`);
    };
    const leave = () => { started = false; glow.current?.classList.remove("on"); release(); };

    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
      cancelAnimationFrame(raf);
      release();
    };
  }, []);

  return <div ref={glow} className="cursor-glow" aria-hidden="true" />;
}
