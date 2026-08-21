'use client';

import { useState } from 'react';

import Marks from '@/components/ui/Marks';
import { GUIA_RATE, HERO_SPECS, MAX_SEATS, SALARY_STEPS } from '@/data';

const money = (n: number) => `$${Math.round(n).toLocaleString('en-US')}`;
const shortMoney = (n: number) => `$${Math.round(n / 1000)}k`;

const TICK_CLASSES =
  'u-heading flex h-[30px] flex-1 cursor-pointer flex-col items-center gap-[5px] border-0 bg-transparent p-0 text-[11px] ink-68 hover:text-accent-700';

export default function Ledger() {
  const [seats, setSeats] = useState(1);
  const [salaryIdx, setSalaryIdx] = useState(1);

  const salary = SALARY_STEPS[salaryIdx];
  const local = seats * salary;
  const guia = seats * GUIA_RATE;
  const saved = Math.max(local - guia, 0);
  const pct = Math.max(Math.round((1 - GUIA_RATE / salary) * 100), 0);

  const seatMarkerLeft = `${(((seats - 0.5) / MAX_SEATS) * 100).toFixed(2)}%`;
  const salaryMarkerLeft = `${(((salaryIdx + 0.5) / SALARY_STEPS.length) * 100).toFixed(2)}%`;
  const guiaBarWidth = `${Math.min((GUIA_RATE / salary) * 100, 100).toFixed(2)}%`;

  return (
    <section
      id="ledger"
      className="u-wrap grid items-start gap-[clamp(32px,5vw,76px)] py-[clamp(40px,6vw,84px)] lg:grid-cols-[minmax(0,1.02fr)_minmax(0,1fr)]"
    >
      {/* the pitch */}
      <div>
        <p className="u-kicker mb-[22px]">cost of one seat</p>
        <h1 className="u-h1 mb-[26px]">
          A $60,000 seat,
          <br />
          rebuilt for
          <br />
          <span className="text-accent-700">$18,000.</span>
        </h1>
        <p className="ink-78 mb-7 max-w-[46ch] text-[17px] leading-[1.6]">
          Guia staffs Philippine-based engineers and operators — developers, technical VAs and admin professionals who
          keep your hours and report into your team. Same scope of work, 70% off payroll. Set the numbers — the ledger
          runs live.
        </p>
        <div className="mb-[34px] flex flex-wrap gap-3">
          <a
            href="#contact"
            className="btn btn-primary btn-mark blueprint whitespace-nowrap px-[22px] py-[13px] text-[13px]"
          >
            Book a strategy call
            <Marks />
          </a>
          <a href="#process" className="btn btn-secondary btn-mark whitespace-nowrap px-[22px] py-[13px] text-[13px]">
            See the process
          </a>
        </div>

        <dl className="grid border-divider sm:grid-cols-3 sm:border-t">
          {HERO_SPECS.map((spec, i) => (
            <div
              key={spec.label}
              className={`border-t border-divider pt-4 sm:border-t-0 ${
                i === 0 ? 'sm:pr-4' : 'sm:border-l sm:border-divider sm:px-4'
              } ${i === HERO_SPECS.length - 1 ? 'sm:pr-0' : ''}`}
            >
              <dt className="u-label mb-1.5 tracking-[0.16em]">{spec.label}</dt>
              <dd className="u-heading text-[21px]">{spec.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      {/* the ledger */}
      <div className="blueprint p-[clamp(20px,2.4vw,30px)]">
        <Marks />

        <div className="mb-6 flex items-baseline justify-between gap-4 border-b border-divider pb-3">
          <span className="u-heading text-[12px] uppercase tracking-[0.2em]">Savings ledger</span>
          <span className="u-heading ink-50 text-[11px] uppercase tracking-[0.16em]">Annual, per team</span>
        </div>

        {/* seats */}
        <div className="mb-[26px]">
          <div className="mb-3.5 flex items-baseline justify-between gap-3">
            <span className="u-heading ink-60 text-[12px] uppercase tracking-[0.16em]">Seats to staff</span>
            <span className="u-heading text-[26px] leading-none text-accent-700">
              {seats === 1 ? '1 seat' : `${seats} seats`}
            </span>
          </div>
          <div className="relative h-[30px]">
            <div className="absolute inset-0 flex items-start">
              {Array.from({ length: MAX_SEATS }, (_, i) => i + 1).map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => setSeats(n)}
                  title={`${n} ${n === 1 ? 'seat' : 'seats'}`}
                  aria-label={`${n} ${n === 1 ? 'seat' : 'seats'}`}
                  aria-pressed={seats === n}
                  className={TICK_CLASSES}
                >
                  <span className="block h-[11px] w-px bg-current" />
                  {n}
                </button>
              ))}
            </div>
            <div
              aria-hidden
              className="pointer-events-none absolute top-0 -ml-[4.5px] h-[9px] w-[9px] bg-accent transition-[left] duration-200"
              style={{ left: seatMarkerLeft }}
            />
          </div>
        </div>

        {/* local salary */}
        <div className="mb-[30px]">
          <div className="mb-3.5 flex items-baseline justify-between gap-3">
            <span className="u-heading ink-60 text-[12px] uppercase tracking-[0.16em]">Local salary, fully loaded</span>
            <span className="u-heading text-[26px] leading-none text-accent-700">{money(salary)}</span>
          </div>
          <div className="relative h-[30px]">
            <div className="absolute inset-0 flex items-start">
              {SALARY_STEPS.map((value, i) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => setSalaryIdx(i)}
                  title={`${money(value)} per year`}
                  aria-label={`${money(value)} per year`}
                  aria-pressed={salaryIdx === i}
                  className={TICK_CLASSES}
                >
                  <span className="block h-[11px] w-px bg-current" />
                  {shortMoney(value)}
                </button>
              ))}
            </div>
            <div
              aria-hidden
              className="pointer-events-none absolute top-0 -ml-[4.5px] h-[9px] w-[9px] bg-accent transition-[left] duration-200"
              style={{ left: salaryMarkerLeft }}
            />
          </div>
        </div>

        {/* the read-out */}
        <div className="border-t border-divider pt-[22px]">
          <div className="u-heading mb-[7px] flex items-baseline justify-between text-[12px] uppercase tracking-[0.14em]">
            <span>Local payroll</span>
            <span>{money(local)}</span>
          </div>
          <div
            aria-hidden
            className="mb-[18px] h-4 border border-accent-400"
            style={{
              backgroundImage:
                'repeating-linear-gradient(135deg, color-mix(in srgb, var(--color-accent) 26%, transparent) 0 2px, transparent 2px 6px)',
            }}
          />

          <div className="u-heading mb-[7px] flex items-baseline justify-between text-[12px] uppercase tracking-[0.14em]">
            <span>Guia payroll</span>
            <span className="text-accent-700">{money(guia)}</span>
          </div>
          <div aria-hidden className="relative mb-2.5 h-4 border border-divider">
            <div
              className="absolute bottom-0 left-0 top-0 bg-accent transition-[width] duration-200"
              style={{ width: guiaBarWidth }}
            />
          </div>
          <div aria-hidden className="relative mb-[22px] h-[22px]">
            <div className="absolute right-0 top-1 h-px bg-ink" style={{ left: guiaBarWidth }} />
            <div className="absolute top-0 h-[9px] w-px bg-ink" style={{ left: guiaBarWidth }} />
            <div className="absolute right-0 top-0 h-[9px] w-px bg-ink" />
            <div className="u-heading absolute right-0 top-[9px] text-[11px] uppercase tracking-[0.14em]">Delta</div>
          </div>

          <div className="flex flex-wrap items-end justify-between gap-[18px] border-t border-divider pt-5">
            <div>
              <p className="u-label ink-55 mb-1 tracking-[0.18em]">Kept, per year</p>
              <p className="u-heading text-[clamp(40px,5.4vw,68px)] leading-[0.9]">{money(saved)}</p>
              <p className="ink-60 mt-2 text-[13px]">{money(saved / 12)} a month back in the business.</p>
            </div>
            <div className="flex-none text-right">
              <p className="u-heading text-[clamp(32px,4.4vw,54px)] leading-[0.9] text-accent-700">{pct}%</p>
              <p className="u-label ink-55 mt-1.5 tracking-[0.16em]">Off payroll</p>
            </div>
          </div>
          <p className="ink-65 mt-4 text-[12px] leading-[1.5]">
            Guia rate held at {money(GUIA_RATE)} average per seat per year. Local figures are fully loaded salary,
            before benefits, desk and recruitment fees.
          </p>
        </div>
      </div>
    </section>
  );
}
