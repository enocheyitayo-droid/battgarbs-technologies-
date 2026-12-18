"use client";

import { useEffect, useRef } from "react";

type Props = {
  name: string; // file stem in /public/media: name.mp4, name.webm, name.jpg
  className?: string;
  style?: React.CSSProperties;
  eager?: boolean;
};

/** Muted looping background video. Plays only while on screen; stays on the poster for reduced-motion users. */
export function LoopVideo({ name, className = "", style, eager = false }: Props) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      v.pause();
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) v.play().catch(() => {});
        else v.pause();
      },
      { threshold: 0.05 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);

  return (
    <video
      ref={ref}
      className={className}
      style={style}
      poster={`/media/${name}.jpg`}
      muted
      loop
      playsInline
      autoPlay={eager}
      preload={eager ? "auto" : "metadata"}
      aria-hidden
      tabIndex={-1}
    >
      <source src={`/media/${name}.webm`} type="video/webm" />
      <source src={`/media/${name}.mp4`} type="video/mp4" />
    </video>
  );
}
