import CanvasText from '@/components/ui/CanvasText';
import { HERO_SPECS, SERVICES } from '@/data';

/**
 * The hero. Deliberately free of figures — the pitch here is the seat and the
 * terms; the money is worked out in the calculator at the foot of the page.
 */
export default function Hero() {
  return (
    <section
      id="hero"
      className="u-wrap grid items-center gap-[clamp(32px,5vw,72px)] py-[clamp(48px,7vw,104px)] lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]"
    >
      {/* The pitch is centred until the hero splits into two columns; once the
          index card sits alongside it, centred copy would float away from the
          column edge it shares with the card. */}
      <div className="text-center lg:text-left">
        <p className="u-kicker mb-6">Remote staffing · Philippines</p>
        {/* The highlight runs larger than its neighbours, so the line it sits
            on needs its own leading — otherwise it crowds the line above. */}
        <h1 className="u-h1 mb-7">
          The same seat,
          <br />
          <CanvasText text="a fraction" className="my-[0.06em] text-[1.14em] leading-[1.06]" />
          <br />
          of the payroll.
        </h1>
        <p className="mx-auto mb-9 max-w-[48ch] text-[17px] leading-[1.65] text-muted lg:mx-0">
          Guia staffs Philippine-based engineers and operators — developers, technical VAs and admin professionals who
          keep your hours and report into your team. Same scope of work, without the local payroll line.
        </p>
        <div className="mb-[clamp(34px,4vw,48px)] flex flex-wrap justify-center gap-3 lg:justify-start">
          <a href="#contact" className="btn btn-primary btn-mark whitespace-nowrap px-7 py-3.5 text-[15px]">
            Book a strategy call
          </a>
          <a href="#calculator" className="btn btn-secondary btn-mark whitespace-nowrap px-7 py-3.5 text-[15px]">
            Run the numbers
          </a>
        </div>

        <dl className="grid gap-x-4 gap-y-5 sm:grid-cols-3">
          {HERO_SPECS.map((spec) => (
            <div key={spec.label}>
              <dt className="u-label mb-2">{spec.label}</dt>
              <dd className="u-heading text-[20px]">{spec.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      {/* the index of what we staff */}
      <div className="blueprint bg-surface p-[clamp(22px,2.6vw,32px)]">
        <div className="mb-5 flex items-center justify-between gap-4">
          <span className="u-heading text-[19px]">Seats we staff</span>
          <span className="u-label">Index</span>
        </div>

        <ol className="grid gap-2.5">
          {SERVICES.map((service) => (
            <li key={service.number} className="rounded-md bg-bg p-[18px] shadow-soft">
              <div className="mb-2.5 flex items-baseline gap-3">
                <span className="u-num">{service.number}</span>
                <p className="u-heading text-[19px] leading-tight">{service.title}</p>
              </div>
              <ul className="flex flex-wrap gap-1.5">
                {service.tags.map((tag) => (
                  <li key={tag} className="tag tag-neutral">
                    {tag}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>

        <p className="mt-5 text-[13px] leading-[1.6] text-muted">
          One invoice covers the placement, payroll, local compliance and HR. You interview, you choose, you hold final
          say.
        </p>
      </div>
    </section>
  );
}
