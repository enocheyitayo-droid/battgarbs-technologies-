import { company, nav } from "@/content/site";
import { Mark } from "./Header";
import { LoopVideo } from "./LoopVideo";

export function Footer() {
  const links = [
    { label: "LinkedIn", href: company.linkedin, external: true },
    { label: "Privacy", href: company.privacy },
    { label: "Contact", href: `mailto:${company.email}` },
  ];

  return (
    <footer className="relative mt-5 px-3 pb-3 sm:px-5 sm:pb-5">
      <div className="relative mx-auto max-w-[88rem] overflow-hidden rounded-[2rem]">
        {/* Dunes loop behind the footer card */}
        <div className="absolute inset-0">
          <LoopVideo
            name="dunes"
            className="h-full w-full object-cover object-bottom"
            style={{
              maskImage: "linear-gradient(180deg, transparent 0%, #000 22%)",
              WebkitMaskImage: "linear-gradient(180deg, transparent 0%, #000 22%)",
            }}
          />
        </div>

        <div className="relative px-3 pt-3 pb-40 sm:px-5 sm:pt-5 sm:pb-64 lg:pb-80">
          <div className="rounded-[1.5rem] border border-white/60 bg-paper/80 px-6 py-6 backdrop-blur-md sm:px-8">
            <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
              <a href="#top" className="flex items-center gap-2.5">
                <Mark />
                <span className="text-lg font-semibold tracking-[-0.01em]">Batt Technologies</span>
              </a>

              <nav aria-label="Footer" className="flex flex-wrap gap-x-7 gap-y-2 text-[13px]">
                {nav
                  .filter((l) => l.href !== "#contact")
                  .map((l) => (
                    <a key={l.href} href={l.href} className="text-ink-soft transition-colors hover:text-ink">
                      {l.label}
                    </a>
                  ))}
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

              <div className="flex items-center gap-2 text-[13px] text-ink-soft">
                <svg viewBox="0 0 16 16" className="h-4 w-4" aria-hidden>
                  <circle cx="8" cy="8" r="6.5" fill="none" stroke="currentColor" />
                  <path d="M1.5 8h13M8 1.5c2 2 2.8 4 2.8 6.5S10 12.5 8 14.5M8 1.5C6 3.5 5.2 5.5 5.2 8S6 12.5 8 14.5" fill="none" stroke="currentColor" />
                </svg>
                {company.location}
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-2 font-mono text-[10px] uppercase leading-[1.7] tracking-[0.14em] text-ink-soft sm:flex-row sm:items-end sm:justify-between">
              <span>
                © <CopyrightYear /> {company.legalName}
                <br />
                Parent of SAMUELFIN and Batt Garbs
              </span>
              <span className="sm:text-right">
                Governance
                <br />
                Strategy · Stewardship
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

async function CopyrightYear() {
  "use cache";
  return <>{new Date().getFullYear()}</>;
}
