# Batt Technologies Nigeria Limited — Corporate Website

Single-page corporate site for Batt Technologies Nigeria Limited, parent company of
Samuel Financial Intelligence (SAMUELFIN) and Batt Garbs.

Built with Next.js (App Router), Tailwind CSS v4 and Framer Motion.

## Develop

```bash
npm install
npm run dev
```

## Editing content

All copy lives in `src/content/site.ts`. Items marked `PLACEHOLDER` (year founded,
registered city, contact email, LinkedIn and privacy links) must be confirmed before launch.

## Palette

Two palettes are defined in `src/app/globals.css`:

- **Ink & Amber** (default): cream `#F5F1E8`, navy ink `#0F1A2B`, amber `#E3892B`
- **Graphite & Cobalt**: off-white `#F3F2EE`, graphite `#16181D`, cobalt `#2F5BFF`

Switch by changing `data-palette` on `<html>` in `src/app/layout.tsx` to `"cobalt"`.

## Structure

- `src/components/Header.tsx` — fixed pill nav with mobile menu
- `src/components/HeroGraphic.tsx` — animated parent → subsidiary network diagram
- `src/components/sections.tsx` — Hero, About, Portfolio, Stats / Why us, CTA band
- `src/components/Sphere.tsx` — dotted sphere for the CTA band
- `src/components/Footer.tsx` — footer with network-horizon graphic
- `src/components/Reveal.tsx` — on-scroll fade + slide reveal
