import { about, company, cta, hero, portfolio, stats, type Venture } from "@/content/site";
import { Reveal } from "./Reveal";
import { LoopVideo } from "./LoopVideo";
import { Arrow } from "./Header";

function Eyebrow({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <p className={`eyebrow ${className}`}>{children}</p>;
}

function Lines({ lines }: { lines: string[] }) {
  return (
    <>
      {lines.map((l, i) => (
        <span key={i} className="block">
          {l}
        </span>
      ))}
    </>
  );
}

/* ───────────────────────── Hero ───────────────────────── */

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-28 sm:pt-32">
      {/* Motion visual: bleeds to the right edge like an editorial cover */}
      <Reveal
        delay={0.15}
        y={0}
        className="pointer-events-none relative mx-auto -mb-4 aspect-[16/9] w-full max-w-none lg:absolute lg:top-28 lg:right-[-5%] lg:mb-0 lg:w-[66%] lg:translate-x-0"
      >
        <LoopVideo
          name="hero"
          eager
          className="h-full w-full object-cover brightness-[1.07] saturate-[1.05]"
          style={{
            maskImage: "radial-gradient(ellipse 50% 50% at 50% 50%, #000 42%, transparent 98%)",
            WebkitMaskImage: "radial-gradient(ellipse 50% 50% at 50% 50%, #000 42%, transparent 98%)",
          }}
        />
        <HeroAnnotations />
      </Reveal>

      <div className="container-x relative">
        <div className="max-w-xl lg:min-h-[34rem]">
          <Reveal>
            <Eyebrow className="leading-[1.7]">
              {hero.eyebrow.map((e) => (
                <span key={e} className="block">
                  {e}
                </span>
              ))}
            </Eyebrow>
          </Reveal>
          <Reveal delay={0.08}>
            <h1 className="display mt-6 text-[2.9rem] sm:text-6xl lg:text-[5.1rem]">
              <Lines lines={hero.title} />
            </h1>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-6 max-w-md font-mono text-[13px] leading-[1.75] text-ink-soft">{hero.lead}</p>
          </Reveal>
          <Reveal delay={0.24} className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
            <a
              href={hero.primaryCta.href}
              className="group inline-flex items-center gap-2.5 rounded-full bg-accent px-6 py-3.5 text-sm font-medium text-on-accent transition-all hover:-translate-y-0.5 hover:bg-accent-deep"
            >
              {hero.primaryCta.label}
              <span aria-hidden className="transition-transform group-hover:translate-x-1">
                →
              </span>
            </a>
            <a
              href={hero.secondaryCta.href}
              className="border-b border-ink/40 pb-0.5 text-sm font-medium transition-colors hover:border-accent hover:text-accent-deep"
            >
              {hero.secondaryCta.label}
            </a>
          </Reveal>
        </div>

        <Reveal delay={0.3} className="mt-12 flex items-center gap-6 pt-5 pb-4 font-mono text-[11px] uppercase tracking-[0.18em] text-ink-soft">
          <span className="shrink-0">01 / 03</span>
          <span className="hidden h-px w-56 bg-ink/25 sm:block" />
          <span className="ml-auto hidden shrink-0 sm:block">{hero.tags.join("  /  ")}</span>
        </Reveal>
      </div>
    </section>
  );
}

function HeroAnnotations() {
  const ticks = [
    { left: "34%", label: "Governance", h: "h-16" },
    { left: "55%", label: "Strategy", h: "h-24" },
    { left: "76%", label: "Ventures", h: "h-12" },
  ];
  return (
    <div className="absolute inset-0 hidden font-mono text-[10px] text-ink sm:block">
      {ticks.map((t) => (
        <div key={t.label} className="absolute top-[-4%] flex -translate-x-1/2 flex-col items-center" style={{ left: t.left }}>
          <span className="tracking-[0.08em]">{t.label}</span>
          <span className={`mt-2 w-px bg-ink ${t.h}`} />
          <span className="h-1.5 w-1.5 rounded-full bg-ink" />
        </div>
      ))}
      <ul className="absolute right-[12%] bottom-[12%] uppercase leading-[1.6] tracking-[0.12em] text-ink-soft">
        <li>Parent company</li>
        <li>Financial intelligence</li>
        <li>Bridal atelier</li>
        <li>Long-term value</li>
      </ul>
    </div>
  );
}

/* ───────────────────────── About ───────────────────────── */

export function About() {
  return (
    <section id="about" className="py-24 sm:py-32">
      <div className="container-x">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-end">
          <Reveal>
            <Eyebrow>{about.eyebrow}</Eyebrow>
            <h2 className="display mt-4 text-4xl sm:text-5xl lg:text-[3.6rem]">
              <Lines lines={about.title} />
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="max-w-md text-[15px] leading-relaxed text-ink-soft">{about.lead}</p>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-px overflow-hidden rounded-3xl border border-line bg-line md:grid-cols-3">
          {about.pillars.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.08} className="group h-full bg-paper p-8 transition-colors duration-500 hover:bg-cream sm:p-10">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-accent-deep">0{i + 1}</span>
                <PillarIcon i={i} />
              </div>
              <h3 className="mt-14 text-xl font-semibold tracking-[-0.02em]">{p.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-soft">{p.body}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function PillarIcon({ i }: { i: number }) {
  const common = { fill: "none", stroke: "currentColor", strokeWidth: 1.4, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  return (
    <svg viewBox="0 0 32 32" className="h-8 w-8 text-ink/70 transition-transform duration-500 group-hover:-translate-y-0.5" aria-hidden>
      {i === 0 && (
        <g {...common}>
          <path d="M16 4l10 4v7c0 6.5-4.3 11-10 13-5.7-2-10-6.5-10-13V8z" />
          <path d="M12 16l3 3 5-6" />
        </g>
      )}
      {i === 1 && (
        <g {...common}>
          <circle cx="16" cy="16" r="11" />
          <circle cx="16" cy="16" r="6" />
          <circle cx="16" cy="16" r="1.5" fill="currentColor" />
          <path d="M16 5v4M27 16h-4" />
        </g>
      )}
      {i === 2 && (
        <g {...common}>
          <rect x="5" y="5" width="9" height="9" rx="2" />
          <rect x="18" y="5" width="9" height="9" rx="2" />
          <rect x="5" y="18" width="9" height="9" rx="2" />
          <rect x="18" y="18" width="9" height="9" rx="2" />
        </g>
      )}
    </svg>
  );
}

/* ───────────────────────── Portfolio ───────────────────────── */

const toneStyles: Record<Venture["tone"] | "accent", string> = {
  dark: "bg-ink text-paper border-ink",
  light: "bg-paper text-ink border-line",
  accent: "bg-accent text-on-accent border-accent",
};

export function Portfolio() {
  return (
    <section id="portfolio" className="border-t border-line bg-paper/50 py-24 sm:py-32">
      <div className="container-x">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-end">
          <Reveal>
            <Eyebrow>{portfolio.eyebrow}</Eyebrow>
            <h2 className="display mt-4 text-4xl sm:text-5xl lg:text-[3.6rem]">
              <Lines lines={portfolio.title} />
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="max-w-md text-[15px] leading-relaxed text-ink-soft">{portfolio.lead}</p>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <Structure />
        </Reveal>

        <div className="relative mt-10 grid gap-5 lg:grid-cols-3 lg:gap-12">
          {/* connector line between cards on desktop */}
          <div aria-hidden className="pointer-events-none absolute top-1/2 right-[8%] left-[8%] hidden h-px border-t border-dashed border-ink/25 lg:block" />
          {portfolio.ventures.map((v, i) => (
            <Reveal key={v.name} delay={i * 0.1} className="relative">
              <VentureCard v={v} />
              {i < 2 && (
                <span
                  aria-hidden
                  className={`absolute top-1/2 -right-[1.85rem] z-10 hidden h-3.5 w-3.5 -translate-y-1/2 rounded-full border-2 lg:block ${
                    i === 0 ? "border-accent bg-paper ring-4 ring-accent/20" : "border-ink bg-paper"
                  }`}
                />
              )}
            </Reveal>
          ))}
          <Reveal delay={0.2} className="relative">
            <a
              href={portfolio.next.cta.href}
              className={`group flex h-full min-h-[22rem] flex-col rounded-3xl border p-7 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_24px_50px_-24px_var(--accent)] sm:p-8 ${toneStyles.accent}`}
            >
              <div className="flex items-start justify-between">
                <span className="font-mono text-sm opacity-80">{portfolio.next.index}</span>
                <PlusIcon />
              </div>
              <h3 className="mt-10 text-2xl font-semibold tracking-[-0.02em]">{portfolio.next.title}</h3>
              <p className="mt-3 max-w-xs text-sm leading-relaxed opacity-85">{portfolio.next.body}</p>
              <span className="mt-auto inline-flex w-fit items-center gap-2 rounded-full bg-paper px-4 py-2 text-[13px] font-medium text-ink transition-transform group-hover:translate-x-1">
                {portfolio.next.cta.label} <span aria-hidden>→</span>
              </span>
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function VentureCard({ v }: { v: Venture }) {
  const dark = v.tone === "dark";
  return (
    <a
      href={v.href}
      target="_blank"
      rel="noopener noreferrer"
      className={`group flex h-full min-h-[22rem] flex-col rounded-3xl border p-7 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_24px_50px_-24px_rgba(15,26,43,0.45)] sm:p-8 ${toneStyles[v.tone]}`}
    >
      <div className="flex items-start justify-between">
        <span className={`font-mono text-sm ${dark ? "text-paper/60" : "text-ink-soft"}`}>{v.index}</span>
        <span className={`rounded-full border px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] ${dark ? "border-paper/20 text-paper/70" : "border-line text-ink-soft"}`}>
          {v.sector}
        </span>
      </div>
      <p className={`mt-10 font-mono text-[11px] uppercase tracking-[0.18em] ${dark ? "text-accent" : "text-accent-deep"}`}>
        {v.shortName}
      </p>
      <h3 className="mt-2 text-2xl font-semibold tracking-[-0.02em]">{v.name}</h3>
      <p className={`mt-3 text-[15px] font-medium leading-snug ${dark ? "text-paper/90" : "text-ink"}`}>“{v.tagline}”</p>
      <p className={`mt-3 text-sm leading-relaxed ${dark ? "text-paper/65" : "text-ink-soft"}`}>{v.description}</p>
      <span
        className={`mt-auto inline-flex w-fit items-center gap-2 rounded-full px-4 py-2 pt-2 text-[13px] font-medium transition-colors ${
          dark ? "bg-paper text-ink group-hover:bg-accent group-hover:text-on-accent" : "bg-ink text-paper group-hover:bg-accent group-hover:text-on-accent"
        }`}
      >
        Visit {v.domain}
        <Arrow className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </span>
    </a>
  );
}

function PlusIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6 transition-transform duration-500 group-hover:rotate-90" aria-hidden>
      <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

/** Simple corporate structure chart: parent → subsidiaries. */
function Structure() {
  return (
    <div className="mt-14 rounded-3xl border border-line bg-paper p-6 sm:p-8" aria-label="Group structure">
      <div className="flex flex-col items-center">
        <p className="eyebrow mb-3">Group structure</p>
        <div className="flex items-center gap-3 rounded-2xl bg-ink px-5 py-3 text-paper">
          <span className="h-2 w-2 rounded-full bg-accent" />
          <span className="text-sm font-semibold sm:text-base">{company.legalName}</span>
          <span className="hidden font-mono text-[10px] uppercase tracking-[0.16em] text-paper/60 sm:inline">Parent</span>
        </div>
        <div aria-hidden className="h-6 w-px bg-ink/30" />
        <div aria-hidden className="h-px w-[min(100%,28rem)] bg-ink/30 max-sm:hidden" />
        <div className="grid w-full max-w-xl grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-8">
          {portfolio.ventures.map((v) => (
            <div key={v.name} className="flex flex-col items-center">
              <div aria-hidden className="h-5 w-px bg-ink/30 max-sm:hidden" />
              <div className="w-full rounded-2xl border border-line bg-cream px-4 py-3 text-center">
                <p className="text-sm font-semibold">{v.name}</p>
                <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-ink-soft">Subsidiary · {v.sector}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ───────────────────────── Stats / Why us ───────────────────────── */

export function Stats() {
  return (
    <section className="py-24 sm:py-32">
      <div className="container-x">
        <Reveal>
          <Eyebrow>{stats.eyebrow}</Eyebrow>
        </Reveal>
        <div className="mt-6 grid grid-cols-2 border-y border-line lg:grid-cols-4">
          {stats.items.map((s, i) => (
            <Reveal
              key={s.label}
              delay={i * 0.07}
              className={`py-8 pr-4 sm:py-10 ${i % 2 === 1 ? "border-l border-line pl-5 sm:pl-8" : ""} ${i >= 2 ? "border-t border-line lg:border-t-0" : ""} ${i === 2 ? "lg:border-l lg:pl-8" : ""}`}
            >
              <p className="display text-5xl sm:text-6xl">{s.value}</p>
              <p className="mt-3 text-sm text-ink-soft">{s.label}</p>
            </Reveal>
          ))}
        </div>

        <div className="mt-24 grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <Reveal>
            <Eyebrow>{stats.why.eyebrow}</Eyebrow>
            <h2 className="display mt-4 max-w-md text-4xl sm:text-5xl">{stats.why.title}</h2>
          </Reveal>
          <div className="grid gap-4 sm:grid-cols-2">
            {stats.why.points.map((p, i) => (
              <Reveal
                key={p.title}
                delay={i * 0.07}
                className="group rounded-2xl border border-line bg-paper p-6 transition-all duration-500 hover:-translate-y-1 hover:border-accent/60"
              >
                <div className="flex items-center gap-3">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent transition-transform group-hover:scale-150" />
                  <h3 className="font-semibold tracking-[-0.01em]">{p.title}</h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-ink-soft">{p.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── CTA band ───────────────────────── */

export function CtaBand() {
  return (
    <section id="contact" className="px-3 sm:px-5">
      <Reveal
        className="relative mx-auto max-w-[88rem] overflow-hidden rounded-[2rem] text-[#140d05]"
        style={{ background: "linear-gradient(180deg, #ce7929 0%, #d8832e 50%, #eca13d 100%)" }}
      >
        {/* Sphere loop: square video pinned right, edges feathered into the band */}
        <div className="pointer-events-none absolute inset-y-0 right-0 hidden aspect-square lg:block">
          <LoopVideo
            name="sphere"
            className="h-full w-full object-cover"
            style={{
              maskImage: "radial-gradient(circle at 50% 50%, #000 48%, transparent 72%)",
              WebkitMaskImage: "radial-gradient(circle at 50% 50%, #000 48%, transparent 72%)",
            }}
          />
        </div>

        <div className="relative grid items-center gap-6 px-6 py-14 sm:px-12 sm:py-16 lg:min-h-[30rem] lg:grid-cols-[1.25fr_1fr] lg:px-16 lg:py-20">
          <div className="relative z-10">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] opacity-75">{cta.eyebrow}</p>
            <h2 className="display mt-4 text-4xl sm:text-5xl lg:text-[3.8rem]">
              <Lines lines={cta.title} />
            </h2>
            <p className="mt-5 max-w-md font-mono text-[13px] leading-[1.75] opacity-85">{cta.body}</p>
            <div className="mt-9 flex flex-wrap items-center gap-5">
              <a
                href={cta.primary.href}
                className="group inline-flex items-center gap-2.5 rounded-full bg-ink px-6 py-3.5 text-sm font-medium text-paper transition-all hover:-translate-y-0.5 hover:shadow-[0_14px_30px_-12px_rgba(0,0,0,0.5)]"
              >
                {cta.primary.label}
                <span aria-hidden className="transition-transform group-hover:translate-x-1">
                  →
                </span>
              </a>
              <span className="hidden h-6 w-px bg-current opacity-30 sm:block" />
              <span className="font-mono text-[12px] opacity-80">{cta.note}</span>
            </div>
          </div>

          <div className="relative -mx-6 aspect-square sm:mx-auto sm:w-80 lg:hidden">
            <LoopVideo
              name="sphere"
              className="h-full w-full object-cover"
              style={{
                maskImage: "radial-gradient(circle at 50% 50%, #000 48%, transparent 70%)",
                WebkitMaskImage: "radial-gradient(circle at 50% 50%, #000 48%, transparent 70%)",
              }}
            />
          </div>

          <ul className="absolute top-14 right-12 z-10 hidden text-right font-mono text-[10px] uppercase leading-[1.8] tracking-[0.16em] opacity-75 xl:block">
            {cta.side.map((s) => (
              <li key={s}>{s}</li>
            ))}
            <li aria-hidden className="mt-6 ml-auto h-px w-24 bg-current opacity-60" />
          </ul>
        </div>
      </Reveal>
    </section>
  );
}
