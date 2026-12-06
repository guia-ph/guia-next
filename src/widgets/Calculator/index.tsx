'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';

import Marks from '@/components/ui/Marks';
import SectionIntro from '@/components/ui/SectionIntro';
import { CALCULATOR_DEFAULTS, CURRENCIES } from '@/data';

const WEEKS_PER_YEAR = 52;

/** Figures are read back whole — this is an estimate, not an invoice. */
const formatMoney = (value: number, code: string) =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: code,
    maximumFractionDigits: 0,
  }).format(Number.isFinite(value) ? value : 0);

/** A number field that stays editable while it is empty or half-typed. */
function RateField({
  id,
  label,
  value,
  onChange,
  suffix,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (next: string) => void;
  suffix?: string;
}) {
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <div className="relative">
        <input
          id={id}
          type="number"
          inputMode="decimal"
          min={0}
          step="any"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className={`input u-heading text-[20px] ${suffix ? 'pr-[62px]' : ''}`}
        />
        {suffix ? (
          <span className="u-heading ink-50 pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[11px] uppercase tracking-[0.16em]">
            {suffix}
          </span>
        ) : null}
      </div>
    </div>
  );
}

export default function Calculator() {
  const [hourlyRate, setHourlyRate] = useState(String(CALCULATOR_DEFAULTS.hourlyRate));
  const [hoursPerWeek, setHoursPerWeek] = useState(String(CALCULATOR_DEFAULTS.hoursPerWeek));
  const [guiaHourlyRate, setGuiaHourlyRate] = useState(String(CALCULATOR_DEFAULTS.vaHourlyRate));
  const [currencyCode, setCurrencyCode] = useState(CURRENCIES[0].code);

  const currency = CURRENCIES.find((item) => item.code === currencyCode) ?? CURRENCIES[0];

  const figures = useMemo(() => {
    const toNumber = (raw: string) => {
      const parsed = Number.parseFloat(raw);
      return Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
    };

    const rate = toNumber(hourlyRate);
    const hours = toNumber(hoursPerWeek);
    const guiaRate = toNumber(guiaHourlyRate);

    const currentWeekly = rate * hours;
    const guiaWeekly = guiaRate * hours;
    const weeklySaved = Math.max(currentWeekly - guiaWeekly, 0);
    const annualSaved = weeklySaved * WEEKS_PER_YEAR;

    return {
      currentWeekly,
      guiaWeekly,
      currentMonthly: (currentWeekly * WEEKS_PER_YEAR) / 12,
      guiaMonthly: (guiaWeekly * WEEKS_PER_YEAR) / 12,
      weeklySaved,
      monthlySaved: annualSaved / 12,
      annualSaved,
      savedPct: rate > 0 ? Math.max(Math.round((1 - guiaRate / rate) * 100), 0) : 0,
    };
  }, [hourlyRate, hoursPerWeek, guiaHourlyRate]);

  /* Rates are entered in the selected currency; the US dollar line is only
     worth showing when that currency isn't already USD. */
  const showUsd = currency.code !== 'USD';
  const usdLine = (value: number) =>
    showUsd ? (
      <span className="ink-55 mt-1.5 block text-[12px]">≈ {formatMoney(value / currency.perUsd, 'USD')}</span>
    ) : null;

  const savedBadge = (
    <span className="u-heading flex-none whitespace-nowrap bg-accent px-2.5 py-1 text-[11px] uppercase tracking-[0.14em] text-bg">
      {figures.savedPct}% saved
    </span>
  );

  const overview = [
    { label: 'Weekly savings', value: figures.weeklySaved, size: 'text-[clamp(24px,2.6vw,32px)]', accent: false },
    { label: 'Monthly savings', value: figures.monthlySaved, size: 'text-[clamp(24px,2.6vw,32px)]', accent: false },
    { label: 'Annual savings', value: figures.annualSaved, size: 'text-[clamp(30px,3.4vw,42px)]', accent: true },
  ];

  const breakdown = [
    { label: 'Current weekly cost', value: figures.currentWeekly, accent: false },
    { label: 'Guia weekly cost', value: figures.guiaWeekly, accent: true },
    { label: 'Current monthly cost', value: figures.currentMonthly, accent: false },
    { label: 'Guia monthly cost', value: figures.guiaMonthly, accent: true },
  ];

  return (
    <section id="calculator" className="border-t border-divider">
      <div className="u-wrap py-[clamp(44px,5.5vw,80px)]">
        <SectionIntro
          className="mb-[clamp(26px,3.5vw,44px)]"
          kicker="the math"
          title="Calculate your savings"
          lead="Estimate what you keep by moving hours to a Guia seat. Enter the rate those hours cost you today, how many there are, and the rate you would pay us."
        />

        <div className="grid items-start gap-[clamp(20px,2.4vw,30px)] lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)]">
          {/* the inputs */}
          <div className="blueprint bg-surface p-[clamp(20px,2.4vw,30px)]">
            <Marks />

            <div className="mb-6 flex items-baseline justify-between gap-4 border-b border-divider pb-3">
              <span className="u-heading text-[12px] uppercase tracking-[0.2em]">Your numbers</span>
              <span className="u-heading ink-50 text-[11px] uppercase tracking-[0.16em]">{currency.code}</span>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <RateField
                id="calc-hourly-rate"
                label="Your hourly rate"
                value={hourlyRate}
                onChange={setHourlyRate}
                suffix={currency.code}
              />
              <RateField
                id="calc-hours"
                label="Hours per week"
                value={hoursPerWeek}
                onChange={setHoursPerWeek}
                suffix="hrs"
              />
              <RateField
                id="calc-guia-rate"
                label="Guia hourly rate"
                value={guiaHourlyRate}
                onChange={setGuiaHourlyRate}
                suffix={currency.code}
              />
              <div className="field">
                <label htmlFor="calc-currency">Where are you based?</label>
                <select
                  id="calc-currency"
                  value={currencyCode}
                  onChange={(event) => setCurrencyCode(event.target.value)}
                  className="input u-heading cursor-pointer text-[16px]"
                >
                  {CURRENCIES.map((item) => (
                    <option key={item.code} value={item.code}>
                      {item.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <Link
              href="/book"
              className="btn btn-primary btn-mark btn-block blueprint mt-7 whitespace-nowrap px-[22px] py-[15px] text-[13px]"
            >
              Get started with a Guia seat
              <Marks />
            </Link>

            <div className="ink-65 mt-[22px] grid gap-2.5 border-t border-divider pt-[18px] text-[12px] leading-[1.55]">
              <p>
                Use your real, all-in hourly cost — salary, taxes and overhead — for the comparison that matches your
                books.
              </p>
              <p>
                Worked in <strong className="ink-78">{currency.code}</strong>
                {showUsd ? ', with an indicative US dollar equivalent' : ''}, over {WEEKS_PER_YEAR} weeks a year. An
                estimate, not a quote —{' '}
                <a href="#contact" className="u-link underline underline-offset-2">
                  the call gives you the real number
                </a>
                .
              </p>
            </div>
          </div>

          {/* the read-out */}
          <div className="grid gap-[clamp(20px,2.4vw,30px)]">
            <div className="blueprint p-[clamp(20px,2.4vw,30px)]">
              <Marks />

              <div className="mb-6 flex items-center justify-between gap-4 border-b border-divider pb-3">
                <span className="u-heading text-[12px] uppercase tracking-[0.2em]">Savings overview</span>
                {savedBadge}
              </div>

              <div className="grid gap-y-5 sm:grid-cols-3 sm:gap-x-4 sm:gap-y-0">
                {overview.map((item, i) => (
                  <div
                    key={item.label}
                    className={
                      i > 0 ? 'border-t border-divider pt-5 sm:border-l sm:border-t-0 sm:pl-4 sm:pt-0' : undefined
                    }
                  >
                    <p className="u-label mb-2 tracking-[0.16em]">{item.label}</p>
                    <p className={`u-heading leading-[0.92] ${item.size} ${item.accent ? 'text-accent-700' : ''}`}>
                      {formatMoney(item.value, currency.code)}
                    </p>
                    {usdLine(item.value)}
                  </div>
                ))}
              </div>
            </div>

            <div className="blueprint p-[clamp(20px,2.4vw,30px)]">
              <Marks />

              <div className="mb-2 flex items-center justify-between gap-4 border-b border-divider pb-3">
                <span className="u-heading text-[12px] uppercase tracking-[0.2em]">Cost breakdown</span>
                <span className="u-heading ink-50 hidden text-[11px] uppercase tracking-[0.16em] sm:inline">
                  Same hours, both rows
                </span>
              </div>

              <dl className="grid">
                {breakdown.map((row) => (
                  <div
                    key={row.label}
                    className="flex items-baseline justify-between gap-4 border-b border-divider py-[15px]"
                  >
                    <dt className="u-label tracking-[0.16em]">{row.label}</dt>
                    <dd className="text-right">
                      <span className={`u-heading text-[22px] leading-none ${row.accent ? 'text-accent-700' : ''}`}>
                        {formatMoney(row.value, currency.code)}
                      </span>
                      {usdLine(row.value)}
                    </dd>
                  </div>
                ))}

                <div className="flex items-center justify-between gap-4 pt-[18px]">
                  <dt className="u-heading text-[12px] uppercase tracking-[0.2em]">You save</dt>
                  <dd>{savedBadge}</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
