import SectionIntro from '@/components/ui/SectionIntro';
import { SECTORS } from '@/data';

/* The one full field in the system: steel ground, type reversed to paper. */
export default function Sectors() {
  return (
    <section id="sectors" className="border-t border-divider bg-accent-900 text-neutral-100">
      <div className="u-wrap py-[clamp(44px,5.5vw,80px)]">
        <SectionIntro
          onDark
          className="mb-[clamp(26px,3.5vw,44px)]"
          kicker="sectors"
          title="What we staff, where"
          lead="Six sectors we place into most weeks. If yours isn't listed, the call is still worth thirty minutes."
        />

        <dl className="grid">
          <div className="hidden border-b border-[color-mix(in_srgb,#f5f5f8_40%,transparent)] md:grid md:grid-cols-[34%_minmax(0,1fr)]">
            <span className="u-heading py-2.5 pr-4 text-[11px] uppercase tracking-[0.18em] text-accent-300">
              Sector
            </span>
            <span className="u-heading px-4 py-2.5 text-[11px] uppercase tracking-[0.18em] text-accent-300">
              Roles we place
            </span>
          </div>

          {SECTORS.map((row, i) => (
            <div
              key={row.sector}
              className={`grid gap-x-4 py-4 md:grid-cols-[34%_minmax(0,1fr)] ${
                i < SECTORS.length - 1 ? 'border-b border-[color-mix(in_srgb,#f5f5f8_16%,transparent)]' : ''
              }`}
            >
              <dt className="u-heading pr-4 text-[22px] leading-[1.15]">{row.sector}</dt>
              <dd className="paper-78 text-[15px] leading-[1.5] md:px-4">{row.roles}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
