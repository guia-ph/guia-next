import Marks from '@/components/ui/Marks';
import { HERO_SPECS, SERVICES } from '@/data';

/**
 * The hero. Deliberately free of figures — the pitch here is the seat and the
 * terms; the money is worked out in the calculator at the foot of the page.
 */
export default function Hero() {
  return (
    <section
      id="hero"
      className="u-wrap grid items-start gap-[clamp(32px,5vw,76px)] py-[clamp(40px,6vw,84px)] lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]"
    >
      {/* the pitch */}
      <div>
        <p className="u-kicker mb-[22px]">remote staffing · philippines</p>
        <h1 className="u-h1 mb-[26px]">
          The same seat,
          <br />
          <span className="text-accent-700">a fraction</span>
          <br />
          of the payroll.
        </h1>
        <p className="ink-78 mb-7 max-w-[46ch] text-[17px] leading-[1.6]">
          Guia staffs Philippine-based engineers and operators — developers, technical VAs and admin professionals who
          keep your hours and report into your team. Same scope of work, without the local payroll line. Run your own
          numbers in the calculator at the bottom of this page.
        </p>
        <div className="mb-[34px] flex flex-wrap gap-3">
          <a
            href="#contact"
            className="btn btn-primary btn-mark blueprint whitespace-nowrap px-[22px] py-[13px] text-[13px]"
          >
            Book a strategy call
            <Marks />
          </a>
          <a
            href="#calculator"
            className="btn btn-secondary btn-mark whitespace-nowrap px-[22px] py-[13px] text-[13px]"
          >
            Run the numbers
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

      {/* the index of what we staff */}
      <div className="blueprint p-[clamp(20px,2.4vw,30px)]">
        <Marks />

        <div className="mb-6 flex items-baseline justify-between gap-4 border-b border-divider pb-3">
          <span className="u-heading text-[12px] uppercase tracking-[0.2em]">Seats we staff</span>
          <span className="u-heading ink-50 text-[11px] uppercase tracking-[0.16em]">Index</span>
        </div>

        <ol className="grid">
          {SERVICES.map((service, i) => (
            <li
              key={service.number}
              className={`grid grid-cols-[38px_minmax(0,1fr)] gap-x-3 py-[18px] ${
                i < SERVICES.length - 1 ? 'border-b border-divider' : ''
              }`}
            >
              <span className="u-num pt-[5px]">{service.number}</span>
              <div>
                <p className="u-heading mb-2 text-[23px] leading-[1.1]">{service.title}</p>
                <ul className="flex flex-wrap gap-x-2 gap-y-1.5">
                  {service.tags.map((tag) => (
                    <li key={tag} className="tag tag-outline">
                      {tag}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>

        <p className="ink-65 mt-[22px] border-t border-divider pt-4 text-[12px] leading-[1.5]">
          One invoice covers the placement, payroll, local compliance and HR. You interview, you choose, you hold final
          say.
        </p>
      </div>
    </section>
  );
}
