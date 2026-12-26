"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { HERO_RIDES } from "@/data/content";
import { asset } from "@/lib/site";

const TYPE_MS = 4200; // time to "generate" one picture
const HOLD_MS = 3200; // time the finished picture stays on screen

/** Hero visual: a bike instrument cluster. It types a prompt, the rev gauge climbs,
    and a real result appears on the screen. The gears switch between results. */
export default function HeroCockpit() {
  const root = useRef(null);
  const [gear, setGear] = useState(0);
  const [progress, setProgress] = useState(1); // finished picture first: also what shows without JavaScript
  const ride = HERO_RIDES[gear];

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let elapsed = 0, last = performance.now(), visible = true;
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
    io.observe(root.current);
    const timer = setInterval(() => {
      const now = performance.now(), dt = now - last;
      last = now;
      if (!visible || document.hidden) return; // rest while nobody is looking
      elapsed += Math.min(dt, 200);
      setProgress(Math.min(1, elapsed / TYPE_MS));
      if (elapsed > TYPE_MS + HOLD_MS) setGear(g => (g + 1) % HERO_RIDES.length); // restarts this effect
    }, 50);
    return () => { clearInterval(timer); io.disconnect(); };
  }, [gear]);

  const typed = ride.line.slice(0, Math.ceil(ride.line.length * Math.min(1, progress * 1.25)));
  const done = progress >= 1;

  return (
    <div className={`cockpit${done ? " done" : ""}`} ref={root} style={{ "--p": progress }}>
      <Link className="cp-screen" href={`/prompts/${ride.slug}/`} aria-label={`Open the prompt behind this picture: ${ride.alt}`}>
        <img key={ride.image} src={asset(ride.image)} alt={ride.alt} width="1200" height="900" fetchPriority={gear === 0 ? "high" : undefined} />
        <span className="cp-scan" aria-hidden="true" />
      </Link>

      <div className="cp-dash">
        <div className="cp-gauge" aria-hidden="true">
          <svg viewBox="0 0 120 120">
            <defs><linearGradient id="rev" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stopColor="#ffc23d" /><stop offset=".55" stopColor="#ff5a1f" /><stop offset="1" stopColor="#ff2e88" /></linearGradient></defs>
            <path className="cp-track" pathLength="100" d="M24.600 95.400A50 50 0 1 1 95.400 95.400" />
            <path className="cp-rev" pathLength="100" d="M24.600 95.400A50 50 0 1 1 95.400 95.400" />
          </svg>
          <strong>{Math.round(progress * 100)}</strong>
          <span>{done ? "Ready" : "Revving"}</span>
        </div>
        <p className="cp-line" aria-hidden="true">{typed}<i /></p>
        <div className="cp-gears" role="group" aria-label="Choose a picture">
          {HERO_RIDES.map((r, i) => (
            <button key={r.image} type="button" className={i === gear ? "on" : ""} aria-pressed={i === gear} aria-label={`Picture ${i + 1}: ${r.alt}`} onClick={() => setGear(i)}>{i + 1}</button>
          ))}
        </div>
      </div>
    </div>
  );
}
