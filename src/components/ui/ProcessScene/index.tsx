import { Check } from 'lucide-react';

/**
 * One small looping diagram per process step, drawn from the design system's
 * own parts — pills, bars, mono labels — rather than from an icon set. Each
 * is decorative: the card's heading and copy carry the meaning, so the whole
 * scene is hidden from assistive tech.
 *
 * Every scene shares a 6s cycle (see globals.scss) and is composed with flex
 * rather than absolute positioning, so it reflows instead of overlapping when
 * the card narrows.
 */

/** The white pill the scenes are mostly built from. */
function Chip({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <span
      className={`u-mono inline-flex items-center gap-1.5 whitespace-nowrap rounded-pill border border-divider bg-bg px-2.5 py-1.5 text-[11px] leading-none text-ink shadow-soft ${className}`}
    >
      {children}
    </span>
  );
}

function Dot({ className = '' }: { className?: string }) {
  return <span className={`h-1.5 w-1.5 flex-none rounded-pill ${className}`} />;
}

/* 01 — a thirty-minute dial that sweeps round, then the outcome lands. */
function StrategyCall() {
  return (
    <div className="flex items-center gap-5">
      <div className="relative h-[86px] w-[86px] flex-none">
        <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90">
          <circle cx="50" cy="50" r="42" fill="none" stroke="var(--color-divider)" strokeWidth="9" />
          <circle
            cx="50"
            cy="50"
            r="42"
            fill="none"
            stroke="var(--color-accent)"
            strokeWidth="9"
            strokeLinecap="round"
            className="scene-dial"
          />
        </svg>
        <span className="u-heading absolute inset-0 grid place-items-center text-[23px] leading-none">30</span>
      </div>

      <div className="grid gap-2">
        <span className="u-mono text-[10.5px] uppercase tracking-[0.08em] text-muted">minutes</span>
        <Chip>
          <Dot className="bg-accent" />
          your hours
        </Chip>
        <span className="scene-pop">
          <Chip className="border-accent-300 text-accent-700">one number</Chip>
        </span>
      </div>
    </div>
  );
}

/* 02 — a selection ring steps down the slate and settles. */
function TalentMatching() {
  const rows = ['Frontend · 6 yrs', 'Operations · 4 yrs', 'QA · 5 yrs'];

  return (
    <div className="flex items-center gap-4">
      {/* No gap between rows: the ring travels in multiples of its own height,
          so any row spacing would put it increasingly out of register with the
          rows it is meant to land on. The rows carry their own breathing room
          by being taller than the chips inside them. */}
      <div className="relative grid">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-9">
          <div className="scene-step h-9 rounded-pill border-2 border-accent" />
        </div>
        {rows.map((row) => (
          <span key={row} className="flex h-9 items-center">
            <Chip className="shadow-none">
              <Dot className="bg-neutral-400" />
              {row}
            </Chip>
          </span>
        ))}
      </div>

      <span className="scene-pop flex-none">
        <Chip className="border-accent-300 text-accent-700">
          <Check size={11} strokeWidth={3} />
          your slate
        </Chip>
      </span>
    </div>
  );
}

/* 03 — the onboarding window filling, with the handover lighting up behind it. */
function Onboarding() {
  const steps = ['contracts', 'equipment', 'compliance', 'payroll'];

  return (
    <div className="grid w-full max-w-[290px] gap-3">
      <div className="flex items-baseline justify-between">
        <span className="u-mono text-[10.5px] text-muted">day 1</span>
        <span className="u-mono text-[10.5px] text-muted">day 20</span>
      </div>

      <div className="h-3 overflow-hidden rounded-pill border border-divider bg-bg">
        <div className="scene-fill h-full rounded-pill bg-accent" />
      </div>

      <div className="flex flex-wrap gap-1.5">
        {steps.map((step, i) => (
          <span
            key={step}
            className="scene-lit u-mono rounded-pill border border-divider bg-bg px-2 py-1 text-[10px] leading-none text-muted"
            /* Each chip lights a beat after the one before, so the fill looks
               like it is switching them on as it passes. */
            style={{ animationDelay: `${i * 0.5}s` }}
          >
            {step}
          </span>
        ))}
      </div>
    </div>
  );
}

/* 04 — a standing line between both sides, with the seat pulsing in the middle.
   The connectors are painted as a gradient on a div rather than drawn as SVG
   lines: a flex-sized <svg> resolved to zero height here, and the divider
   token is nearly invisible against the card's surface. */
function Connector() {
  return <span className="scene-wire h-0.5 flex-1" />;
}

function OngoingSupport() {
  return (
    <div className="flex w-full max-w-[310px] items-center justify-between gap-2">
      <Chip>you</Chip>

      <Connector />

      <span className="relative grid h-11 w-11 flex-none place-items-center">
        <span className="scene-ring absolute inset-0 rounded-pill bg-accent" />
        <span className="u-mono relative grid h-11 w-11 place-items-center rounded-pill bg-accent text-[9.5px] leading-none text-white">
          Guia
        </span>
      </span>

      <Connector />

      <Chip>the seat</Chip>
    </div>
  );
}

const SCENES: Record<string, () => JSX.Element> = {
  '01': StrategyCall,
  '02': TalentMatching,
  '03': Onboarding,
  '04': OngoingSupport,
};

export default function ProcessScene({ step }: { step: string }) {
  const Scene = SCENES[step];
  if (!Scene) return null;

  return (
    <div className="scene" aria-hidden>
      <Scene />
    </div>
  );
}
