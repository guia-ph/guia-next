'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';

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
          className={`input u-heading text-[20px] ${suffix ? 'pr-[66px]' : ''}`}
        />
        {suffix ? (
          <span className="u-mono pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[11px] uppercase tracking-[0.06em] text-muted">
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
      <span className="u-mono mt-1.5 block text-[12px] text-muted">
        ≈ {formatMoney(value / currency.perUsd, 'USD')}
      </span>
    ) : null;

  const savedBadge = (
    <span className="u-mono flex-none whitespace-nowrap rounded-pill bg-accent px-3 py-1.5 text-[11.5px] text-white">
      {figures.savedPct}% saved
    </span>
  );

  const overview = [
    { label: 'Weekly savings', value: figures.weeklySaved, accent: false },
    { label: 'Monthly savings', value: figures.monthlySaved, accent: false },
    { label: 'Annual savings', value: figures.annualSaved, accent: true },
  ];

  /* Annual is both the largest type and the largest number, which is why it
     was the one running past its edge: a third of the panel cannot hold eight
     digits at 44px. It takes the full row instead, and the two smaller
     figures share the row above.

     The step-down below is the backstop for what the extra width still does
     not cover — a long currency code, a narrow viewport, a rate someone types
     to see what happens. All three figures step together off the longest of
     them so they stay a set rather than drifting out of proportion. */
  const longestFigure = Math.max(...overview.map((item) => formatMoney(item.value, currency.code).length));
  const sizeStep = longestFigure <= 8 ? 0 : longestFigure <= 11 ? 1 : longestFigure <= 14 ? 2 : 3;
  const FIGURE_SIZES = [
    { base: 'text-[clamp(24px,2.6vw,32px)]', lead: 'text-[clamp(30px,3.6vw,46px)]' },
    { base: 'text-[clamp(20px,2.2vw,26px)]', lead: 'text-[clamp(26px,3.2vw,40px)]' },
    { base: 'text-[clamp(17px,1.9vw,21px)]', lead: 'text-[clamp(21px,2.6vw,32px)]' },
    { base: 'text-[clamp(15px,1.6vw,18px)]', lead: 'text-[clamp(18px,2.1vw,26px)]' },
  ];
  const figureSize = (lead: boolean) => (lead ? FIGURE_SIZES[sizeStep].lead : FIGURE_SIZES[sizeStep].base);

  /* The breakdown rows put label and figure on one line, so the figure keeps
     its own width and the label gives way instead. */
  const breakdownSize = ['text-[22px]', 'text-[20px]', 'text-[17px]', 'text-[15px]'][sizeStep];

  const breakdown = [
    { label: 'Current weekly cost', value: figures.currentWeekly, accent: false },
    { label: 'Guia weekly cost', value: figures.guiaWeekly, accent: true },
    { label: 'Current monthly cost', value: figures.currentMonthly, accent: false },
    { label: 'Guia monthly cost', value: figures.guiaMonthly, accent: true },
  ];

  return (
    <section id="calculator" className="border-t border-divider">
      <div className="u-wrap py-[clamp(52px,6.5vw,96px)]">
        <SectionIntro
          className="mb-[clamp(30px,4vw,52px)]"
          kicker="the math"
          title="Calculate your savings"
          lead="Estimate what you keep by moving hours to a Guia seat. Enter the rate those hours cost you today, how many there are, and the rate you would pay us."
        />

        <div className="grid items-start gap-4 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)]">
          {/* the inputs */}
          <div className="blueprint bg-surface p-[clamp(22px,2.6vw,32px)]">
            <div className="mb-6 flex items-center justify-between gap-4">
              <span className="u-heading text-[19px]">Your numbers</span>
              <span className="u-label">{currency.code}</span>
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
                  className="input cursor-pointer text-[15px]"
                >
                  {CURRENCIES.map((item) => (
                    <option key={item.code} value={item.code}>
                      {item.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <Link href="/book" className="btn btn-primary btn-mark btn-block mt-7 whitespace-nowrap py-3.5 text-[15px]">
              Get started with a Guia seat
            </Link>

            <div className="mt-7 grid gap-2.5 border-t border-divider pt-6 text-[13px] leading-[1.6] text-muted">
              <p>
                Use your real, all-in hourly cost — salary, taxes and overhead — for the comparison that matches your
                books.
              </p>
              <p>
                Worked in <strong className="font-semibold text-ink">{currency.code}</strong>
                {showUsd ? ', with an indicative US dollar equivalent' : ''}, over {WEEKS_PER_YEAR} weeks a year. An
                estimate, not a quote —{' '}
                <a href="#contact" className="u-link text-accent-700">
                  the call gives you the real number
                </a>
                .
              </p>
            </div>
          </div>

          {/* the read-out */}
          <div className="grid gap-4">
            <div className="blueprint p-[clamp(22px,2.6vw,32px)]">
              <div className="mb-6 flex items-center justify-between gap-4">
                <span className="u-heading text-[19px]">Savings overview</span>
                {savedBadge}
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                {overview.map((item) => (
                  <div
                    key={item.label}
                    className={`min-w-0 rounded-md bg-surface p-5 ${item.accent ? 'sm:col-span-2' : ''}`}
                  >
                    <p className="u-label mb-2.5">{item.label}</p>
                    <p
                      className={`u-heading tabular-nums leading-[0.95] ${figureSize(item.accent)} ${
                        item.accent ? 'text-accent' : ''
                      }`}
                    >
                      {formatMoney(item.value, currency.code)}
                    </p>
                    {usdLine(item.value)}
                  </div>
                ))}
              </div>
            </div>

            <div className="blueprint p-[clamp(22px,2.6vw,32px)]">
              <div className="mb-3 flex items-center justify-between gap-4">
                <span className="u-heading text-[19px]">Cost breakdown</span>
                <span className="u-label hidden sm:inline">Same hours, both rows</span>
              </div>

              <dl className="grid">
                {breakdown.map((row) => (
                  <div
                    key={row.label}
                    className="flex items-baseline justify-between gap-4 border-b border-divider py-4"
                  >
                    <dt className="u-label min-w-0">{row.label}</dt>
                    <dd className="flex-none text-right">
                      <span
                        className={`u-heading tabular-nums leading-none ${breakdownSize} ${
                          row.accent ? 'text-accent' : ''
                        }`}
                      >
                        {formatMoney(row.value, currency.code)}
                      </span>
                      {usdLine(row.value)}
                    </dd>
                  </div>
                ))}

                <div className="flex items-center justify-between gap-4 pt-5">
                  <dt className="u-heading text-[19px]">You save</dt>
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
