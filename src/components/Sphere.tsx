"use client";

import { motion, useReducedMotion } from "framer-motion";

const R = 150;
const C = 200;
const TILT = (-22 * Math.PI) / 180;

type Dot = { x: number; y: number; r: number; o: number };

/** Orthographic projection of a lat/long dot grid onto a tilted sphere. */
const dots: Dot[] = (() => {
  const out: Dot[] = [];
  for (let lat = -84; lat <= 84; lat += 7) {
    const phi = (lat * Math.PI) / 180;
    const ring = Math.cos(phi);
    const count = Math.max(6, Math.round(52 * ring));
    for (let k = 0; k < count; k++) {
      const lam = (k / count) * Math.PI * 2 + lat * 0.03;
      const x0 = ring * Math.cos(lam);
      const y0 = Math.sin(phi);
      const z0 = ring * Math.sin(lam);
      // tilt around the x axis
      const y = y0 * Math.cos(TILT) - z0 * Math.sin(TILT);
      const z = y0 * Math.sin(TILT) + z0 * Math.cos(TILT);
      if (z < -0.05) continue;
      const depth = (z + 0.05) / 1.05;
      out.push({
        x: Math.round((C + x0 * R) * 10) / 10,
        y: Math.round((C + y * R) * 10) / 10,
        r: Math.round((1 + depth * 3.1) * 100) / 100,
        o: Math.round((0.25 + depth * 0.75) * 100) / 100,
      });
    }
  }
  return out;
})();

export function Sphere() {
  const reduce = useReducedMotion();
  return (
    <motion.svg
      viewBox="0 0 400 400"
      className="h-auto w-full"
      aria-hidden
      animate={reduce ? undefined : { y: [0, -8, 0] }}
      transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
    >
      <defs>
        <radialGradient id="sphere-fill" cx="38%" cy="32%" r="70%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.45" />
          <stop offset="55%" stopColor="#ffffff" stopOpacity="0.08" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0.18" />
        </radialGradient>
      </defs>
      <ellipse cx={C} cy={C + R + 26} rx={R * 0.8} ry="12" fill="var(--ink)" opacity="0.18" />
      <circle cx={C} cy={C} r={R + 2} fill="url(#sphere-fill)" />
      {dots.map((d, i) => (
        <circle key={i} cx={d.x} cy={d.y} r={d.r} fill="var(--ink)" opacity={d.o} />
      ))}
      <motion.g
        animate={reduce ? undefined : { rotate: 360 }}
        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
        style={{ transformOrigin: `${C}px ${C}px` }}
      >
        <ellipse cx={C} cy={C} rx={R + 34} ry={R * 0.32} fill="none" stroke="var(--ink)" strokeOpacity="0.35" strokeDasharray="1 7" transform={`rotate(-18 ${C} ${C})`} />
      </motion.g>
      <circle cx={C + R + 20} cy={C - 52} r="5" fill="var(--paper)" />
    </motion.svg>
  );
}
