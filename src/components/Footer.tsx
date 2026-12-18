import { company, nav } from "@/content/site";
import { makeNetwork } from "@/lib/network";
import { Mark } from "./Header";

const net = makeNetwork({ seed: 21, count: 70, x: [0, 1200], y: [70, 240], maxDist: 95, minGap: 34 });

export function Footer() {
  const links = [
    { label: "LinkedIn", href: company.linkedin, external: true },
    { label: "Privacy", href: company.privacy },
    { label: "Contact", href: `mailto:${company.email}` },
  ];

  return (
    <footer className="relative mt-5 overflow-hidden px-3 pb-3 sm:px-5 sm:pb-5">
      <div className="relative mx-auto max-w-[88rem] overflow-hidden rounded-[2rem] border border-line bg-paper">
        <div className="relative z-10 px-6 pt-10 sm:px-12 lg:px-16">
          <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
            <div>
              <div className="flex items-center gap-2.5">
                <Mark />
                <span className="text-lg font-semibold tracking-[-0.01em]">{company.legalName}</span>
              </div>
              <p className="eyebrow mt-4 max-w-xs leading-[1.7]">
                Technology holding company. Parent of Samuel Financial Intelligence and Batt Garbs.
              </p>
            </div>

            <nav aria-label="Footer" className="flex flex-wrap gap-x-8 gap-y-3 text-sm">
              {nav.filter((l) => l.href !== "#contact").map((l) => (
                <a key={l.href} href={l.href} className="text-ink-soft transition-colors hover:text-ink">
                  {l.label}
                </a>
              ))}
              <span className="hidden w-px bg-line md:block" />
              {links.map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  {...(l.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="text-ink-soft transition-colors hover:text-ink"
                >
                  {l.label}
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-2 text-sm text-ink-soft">
              <svg viewBox="0 0 16 16" className="h-4 w-4" aria-hidden>
                <circle cx="8" cy="8" r="6.5" fill="none" stroke="currentColor" />
                <path d="M1.5 8h13M8 1.5c2 2 2.8 4 2.8 6.5S10 12.5 8 14.5M8 1.5C6 3.5 5.2 5.5 5.2 8S6 12.5 8 14.5" fill="none" stroke="currentColor" />
              </svg>
              {company.location}
            </div>
          </div>

          <div className="mt-10 flex flex-col gap-2 border-t border-line py-5 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-soft sm:flex-row sm:justify-between">
            <span>
              © <CopyrightYear /> {company.legalName}
            </span>
            <span>Governance · Strategy · Stewardship</span>
          </div>
        </div>

        {/* Decorative network horizon echoing the hero motif */}
        <svg viewBox="0 0 1200 260" preserveAspectRatio="xMidYMax slice" className="block h-40 w-full sm:h-56" aria-hidden>
          <defs>
            <linearGradient id="foot-fade" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--paper)" stopOpacity="1" />
              <stop offset="45%" stopColor="var(--paper)" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="foot-glow" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="var(--accent)" stopOpacity="0" />
              <stop offset="50%" stopColor="var(--accent)" stopOpacity="0.22" />
              <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
            </linearGradient>
          </defs>
          <rect x="0" y="120" width="1200" height="140" fill="url(#foot-glow)" />
          {/* perspective grid */}
          {Array.from({ length: 25 }, (_, i) => (
            <line key={`v${i}`} x1={600} y1={60} x2={-600 + i * 100} y2={260} stroke="var(--ink)" strokeOpacity="0.08" />
          ))}
          {[110, 140, 175, 215, 258].map((y) => (
            <line key={`h${y}`} x1={0} y1={y} x2={1200} y2={y} stroke="var(--ink)" strokeOpacity="0.08" />
          ))}
          {net.edges.map((e, i) => (
            <line key={i} x1={e.a.x} y1={e.a.y} x2={e.b.x} y2={e.b.y} stroke="var(--accent)" strokeOpacity="0.45" strokeWidth="0.8" />
          ))}
          {net.nodes.map((n, i) => (
            <circle key={i} cx={n.x} cy={n.y} r={n.r} fill={i % 3 === 0 ? "var(--ink)" : "var(--accent)"} opacity="0.8" />
          ))}
          <rect x="0" y="0" width="1200" height="260" fill="url(#foot-fade)" />
        </svg>
      </div>
    </footer>
  );
}

async function CopyrightYear() {
  "use cache";
  return <>{new Date().getFullYear()}</>;
}
