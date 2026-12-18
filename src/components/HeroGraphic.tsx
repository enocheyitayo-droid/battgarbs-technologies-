"use client";

import { motion, useReducedMotion } from "framer-motion";
import { makeNetwork } from "@/lib/network";

const CORE = { x: 235, y: 272 };
const CHILDREN = [
  { x: 505, y: 150, label: "SAMUELFIN", sub: "Financial intelligence" },
  { x: 505, y: 396, label: "BATT GARBS", sub: "Atelier · Berlin" },
];

const raw = makeNetwork({ seed: 7, count: 46, x: [30, 590], y: [60, 500], maxDist: 78, minGap: 30 });
const keep = (n: { x: number; y: number }) =>
  Math.hypot(n.x - CORE.x, n.y - CORE.y) > 125 &&
  CHILDREN.every((c) => Math.hypot(n.x - c.x, n.y - c.y) > 48) &&
  !(n.x > 290 && n.x < 470 && n.y > 252 && n.y < 292);
const nodes = raw.nodes.filter(keep);
const edges = raw.edges.filter((e) => keep(e.a) && keep(e.b));

const branch = (c: { x: number; y: number }) =>
  `M ${CORE.x + 62} ${CORE.y} H 405 Q 420 ${CORE.y} 420 ${CORE.y + (c.y > CORE.y ? 15 : -15)} V ${
    c.y + (c.y > CORE.y ? -15 : 15)
  } Q 420 ${c.y} 435 ${c.y} H ${c.x - 22}`;

export function HeroGraphic() {
  const reduce = useReducedMotion();
  const ease = [0.22, 1, 0.36, 1] as const;

  return (
    <svg viewBox="0 0 620 540" className="h-auto w-full" role="img" aria-label="Diagram: Batt Technologies as parent company connected to its two portfolio ventures, SAMUELFIN and Batt Garbs">
      <defs>
        <radialGradient id="hero-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.28" />
          <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
        </radialGradient>
        <pattern id="hero-dots" width="20" height="20" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r="0.9" fill="var(--ink)" opacity="0.13" />
        </pattern>
        <linearGradient id="core-top" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#24324a" />
          <stop offset="100%" stopColor="var(--ink)" />
        </linearGradient>
      </defs>

      <rect x="0" y="40" width="620" height="500" fill="url(#hero-dots)" />
      <circle cx="470" cy="275" r="230" fill="url(#hero-glow)" />

      {/* Annotation ticks */}
      {[
        { x: 110, label: "GOVERNANCE", h: 70 },
        { x: 300, label: "STRATEGY", h: 110 },
        { x: 500, label: "VENTURES", h: 60 },
      ].map((t, i) => (
        <motion.g key={t.label} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.1 + i * 0.15, duration: 0.8 }}>
          <text x={t.x} y="14" textAnchor="middle" className="fill-ink font-mono" fontSize="10" letterSpacing="1.6">
            {t.label}
          </text>
          <line x1={t.x} y1="24" x2={t.x} y2={24 + t.h} stroke="var(--ink)" strokeWidth="1" />
          <circle cx={t.x} cy={24 + t.h} r="2.5" fill="var(--ink)" />
        </motion.g>
      ))}

      {/* Network field */}
      <g>
        {edges.map((e, i) => (
          <motion.line
            key={`e${i}`}
            x1={e.a.x}
            y1={e.a.y}
            x2={e.b.x}
            y2={e.b.y}
            stroke={e.a.x > 330 ? "var(--accent)" : "var(--ink)"}
            strokeOpacity={e.a.x > 330 ? 0.55 : 0.2}
            strokeWidth="0.8"
            initial={{ pathLength: reduce ? 1 : 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.4, delay: 0.4 + (i % 20) * 0.04, ease }}
          />
        ))}
        {nodes.map((n, i) => (
          <motion.circle
            key={`n${i}`}
            cx={n.x}
            cy={n.y}
            r={n.r}
            fill={n.x > 330 ? "var(--accent)" : "var(--ink)"}
            fillOpacity={n.x > 330 ? 0.9 : 0.35}
            initial={{ opacity: 0, scale: 0.4 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.5 + i * 0.025 }}
            style={{ transformOrigin: `${n.x}px ${n.y}px` }}
          />
        ))}
      </g>

      {/* Orbit rings around the core */}
      <motion.g
        animate={reduce ? undefined : { rotate: 360 }}
        transition={{ duration: 90, repeat: Infinity, ease: "linear" }}
        style={{ transformOrigin: `${CORE.x}px ${CORE.y}px` }}
      >
        <circle cx={CORE.x} cy={CORE.y} r="112" fill="none" stroke="var(--ink)" strokeOpacity="0.25" strokeDasharray="2 6" />
        <circle cx={CORE.x + 112} cy={CORE.y} r="3" fill="var(--accent)" />
      </motion.g>
      <circle cx={CORE.x} cy={CORE.y} r="84" fill="none" stroke="var(--ink)" strokeOpacity="0.12" />

      {/* Branches: parent → subsidiaries */}
      {CHILDREN.map((c, i) => (
        <motion.path
          key={c.label}
          d={branch(c)}
          fill="none"
          stroke="var(--accent)"
          strokeWidth="2"
          strokeLinecap="round"
          initial={{ pathLength: reduce ? 1 : 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.2, delay: 0.9 + i * 0.2, ease }}
        />
      ))}

      {/* Core: layered blocks */}
      <motion.g
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease }}
      >
        <rect x={CORE.x - 52} y={CORE.y - 40} width="104" height="104" rx="18" fill="var(--ink)" opacity="0.12" />
        <rect x={CORE.x - 57} y={CORE.y - 50} width="104" height="104" rx="18" fill="var(--ink)" opacity="0.35" />
        <rect x={CORE.x - 62} y={CORE.y - 60} width="104" height="104" rx="18" fill="url(#core-top)" />
        <path
          d={`M ${CORE.x - 28} ${CORE.y - 34} v 52 M ${CORE.x - 28} ${CORE.y - 34} h 22 a 12 12 0 0 1 0 24 h -22 m 0 0 h 26 a 14 14 0 0 1 0 28 h -26`}
          fill="none"
          stroke="var(--paper)"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx={CORE.x + 24} cy={CORE.y - 40} r="6" fill="var(--accent)" />
        <text x={CORE.x - 10} y={CORE.y + 76} textAnchor="middle" className="fill-ink font-mono" fontSize="10" letterSpacing="1.6">
          PARENT COMPANY
        </text>
      </motion.g>

      {/* Subsidiary nodes */}
      {CHILDREN.map((c, i) => (
        <motion.g
          key={`c-${c.label}`}
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 1.7 + i * 0.2, ease }}
          style={{ transformOrigin: `${c.x}px ${c.y}px` }}
        >
          {!reduce && (
            <motion.circle
              cx={c.x}
              cy={c.y}
              r="20"
              fill="none"
              stroke="var(--accent)"
              animate={{ r: [20, 34], opacity: [0.6, 0] }}
              transition={{ duration: 2.8, repeat: Infinity, delay: i * 1.4, ease: "easeOut" }}
            />
          )}
          <circle cx={c.x} cy={c.y} r="20" fill="var(--paper)" stroke="var(--accent)" strokeWidth="2" />
          <circle cx={c.x} cy={c.y} r="8" fill="var(--accent)" />
          <text x={c.x} y={c.y + 40} textAnchor="middle" className="fill-ink font-mono" fontSize="10.5" fontWeight="600" letterSpacing="1.4">
            {c.label}
          </text>
          <text x={c.x} y={c.y + 54} textAnchor="middle" className="fill-ink-soft font-mono" fontSize="9" letterSpacing="0.6">
            {c.sub}
          </text>
        </motion.g>
      ))}
    </svg>
  );
}
