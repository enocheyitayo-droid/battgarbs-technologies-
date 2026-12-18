/** Deterministic pseudo-random network generator so server and client render identically. */
function mulberry32(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export type Node = { x: number; y: number; r: number };
export type Edge = { a: Node; b: Node; d: number };

const round = (n: number) => Math.round(n * 10) / 10;

export function makeNetwork(opts: {
  seed: number;
  count: number;
  x: [number, number];
  y: [number, number];
  maxDist: number;
  minGap?: number;
}): { nodes: Node[]; edges: Edge[] } {
  const rand = mulberry32(opts.seed);
  const nodes: Node[] = [];
  const minGap = opts.minGap ?? 18;
  let guard = 0;
  while (nodes.length < opts.count && guard++ < opts.count * 60) {
    const x = round(opts.x[0] + rand() * (opts.x[1] - opts.x[0]));
    const y = round(opts.y[0] + rand() * (opts.y[1] - opts.y[0]));
    if (nodes.some((n) => Math.hypot(n.x - x, n.y - y) < minGap)) continue;
    nodes.push({ x, y, r: round(1.6 + rand() * 2.6) });
  }
  const edges: Edge[] = [];
  for (let i = 0; i < nodes.length; i++) {
    for (let j = i + 1; j < nodes.length; j++) {
      const d = Math.hypot(nodes[i].x - nodes[j].x, nodes[i].y - nodes[j].y);
      if (d < opts.maxDist) edges.push({ a: nodes[i], b: nodes[j], d });
    }
  }
  return { nodes, edges };
}
