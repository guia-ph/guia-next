import SectionIntro from '@/components/ui/SectionIntro';
import { SECTORS } from '@/data';

/* The one full field in the system: an ink panel inset from the page, with
   the sector cards running past on a loop. */
export default function Sectors() {
  return (
    <section id="sectors" className="border-t border-divider">
      <div className="u-wrap py-[clamp(52px,6.5vw,96px)]">
        <div className="overflow-hidden rounded-xl bg-field py-[clamp(34px,4vw,56px)] text-field-text">
          <div className="px-[clamp(22px,3.2vw,52px)]">
            <SectionIntro
              onDark
              className="mb-[clamp(28px,3.5vw,44px)]"
              kicker="sectors"
              title="What we staff, where"
              lead="Six sectors we place into most weeks. If yours isn't listed, the call is still worth thirty minutes."
            />
          </div>

          {/* Two identical copies ride the track so the -50% translate lands
              the second where the first began; the duplicate is hidden from
              assistive tech so the list is announced once. */}
          <div className="marquee-host relative">
            <div className="marquee gap-3.5" style={{ ['--marquee-duration' as string]: '52s' }}>
              {[0, 1].map((copy) => (
                <ul key={copy} aria-hidden={copy === 1} className="flex shrink-0 gap-3.5 pl-3.5">
                  {SECTORS.map((row) => (
                    <li
                      key={row.sector}
                      className="w-[clamp(248px,26vw,324px)] shrink-0 rounded-lg border border-white/10 bg-white/[0.06] p-6"
                    >
                      <h3 className="u-heading mb-2.5 text-[21px] leading-tight">{row.sector}</h3>
                      <p className="paper-72 text-[14px] leading-[1.6]">{row.roles}</p>
                    </li>
                  ))}
                </ul>
              ))}
            </div>

            {/* Both edges fade into the panel so cards arrive and leave rather
                than being chopped off at the boundary. */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-y-0 left-0 w-[clamp(24px,5vw,72px)]"
              style={{ background: 'linear-gradient(to right, var(--color-field), transparent)' }}
            />
            <div
              aria-hidden
              className="pointer-events-none absolute inset-y-0 right-0 w-[clamp(24px,5vw,72px)]"
              style={{ background: 'linear-gradient(to left, var(--color-field), transparent)' }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
