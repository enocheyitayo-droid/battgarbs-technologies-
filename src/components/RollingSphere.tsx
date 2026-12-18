"use client";

import { useEffect, useRef } from "react";

/**
 * A dimpled amber ball that rolls continuously in place.
 * Drawn on canvas so the rotation never reverses or jumps.
 */
export function RollingSphere({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let visible = true;
    let size = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      size = canvas.clientWidth;
      canvas.width = size * dpr;
      canvas.height = size * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    // Lat/long grid of dimples on a unit sphere.
    const dimples: { lat: number; lon: number }[] = [];
    for (let lat = -82; lat <= 82; lat += 6.5) {
      const phi = (lat * Math.PI) / 180;
      const n = Math.max(6, Math.round(56 * Math.cos(phi)));
      for (let k = 0; k < n; k++) dimples.push({ lat: phi, lon: (k / n) * Math.PI * 2 });
    }

    const tilt = (-18 * Math.PI) / 180; // axis tilted toward the viewer
    const light = { x: -0.45, y: -0.55, z: 0.7 };

    const draw = (t: number) => {
      const W = size;
      if (!W) return;
      ctx.clearRect(0, 0, W, W);
      const bob = reduce ? 0 : Math.sin(t / 1600) * W * 0.012;
      const cx = W / 2;
      const cy = W * 0.46 + bob;
      const R = W * 0.36;

      // contact shadow
      const sh = ctx.createRadialGradient(cx, W * 0.9, 0, cx, W * 0.9, R * 0.95);
      sh.addColorStop(0, `rgba(80,35,5,${(0.36 - bob / W).toFixed(3)})`);
      sh.addColorStop(1, "rgba(80,35,5,0)");
      ctx.save();
      ctx.scale(1, 0.18);
      ctx.fillStyle = sh;
      ctx.beginPath();
      ctx.arc(cx, (W * 0.9) / 0.18, R, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // ball body
      const body = ctx.createRadialGradient(cx - R * 0.42, cy - R * 0.48, R * 0.05, cx, cy, R * 1.05);
      body.addColorStop(0, "#ffc27a");
      body.addColorStop(0.35, "#f0973a");
      body.addColorStop(0.78, "#c96d1e");
      body.addColorStop(1, "#8f4a12");
      ctx.fillStyle = body;
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.fill();

      // dimples
      const spin = reduce ? 0 : (t / 1000) * 0.32; // radians per second
      const ct = Math.cos(tilt);
      const st = Math.sin(tilt);
      for (const d of dimples) {
        const lon = d.lon + spin;
        const x0 = Math.cos(d.lat) * Math.sin(lon);
        const y0 = -Math.sin(d.lat);
        const z0 = Math.cos(d.lat) * Math.cos(lon);
        const y = y0 * ct - z0 * st;
        const z = y0 * st + z0 * ct;
        if (z <= 0.04) continue;
        const px = cx + x0 * R;
        const py = cy + y * R;
        const r = R * 0.034;
        // foreshortening: squash along the radial direction
        const ang = Math.atan2(y, x0);
        const lit = Math.max(0, x0 * light.x + y * light.y + z * light.z);
        ctx.save();
        ctx.translate(px, py);
        ctx.rotate(ang);
        // rim highlight
        ctx.fillStyle = `rgba(255,214,160,${0.25 + lit * 0.45})`;
        ctx.beginPath();
        ctx.ellipse(-r * 0.12, 0, r * z * 1.08 + 0.3, r * 1.08, 0, 0, Math.PI * 2);
        ctx.fill();
        // hole
        ctx.fillStyle = `rgba(${18 + lit * 20},${22 + lit * 18},${34 + lit * 14},${0.55 + z * 0.45})`;
        ctx.beginPath();
        ctx.ellipse(0, 0, r * z, r, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // soft terminator so the edge falls into shadow
      const rim = ctx.createRadialGradient(cx - R * 0.2, cy - R * 0.25, R * 0.55, cx, cy, R);
      rim.addColorStop(0, "rgba(120,55,10,0)");
      rim.addColorStop(1, "rgba(120,55,10,0.35)");
      ctx.fillStyle = rim;
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.fill();
    };

    const loop = (t: number) => {
      draw(t);
      if (!reduce && visible) raf = requestAnimationFrame(loop);
    };

    resize();
    draw(0);
    const ro = new ResizeObserver(() => {
      resize();
      draw(performance.now());
    });
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible && !reduce) raf = requestAnimationFrame(loop);
    });
    io.observe(canvas);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
    };
  }, []);

  return <canvas ref={ref} className={`block aspect-square w-full ${className}`} aria-hidden />;
}
