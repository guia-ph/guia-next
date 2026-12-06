import SectionIntro from '@/components/ui/SectionIntro';
import { STANDARDS } from '@/data';

export default function Standard() {
  return (
    <section id="standard" className="border-t border-divider">
      <div className="u-wrap pt-[clamp(52px,6.5vw,96px)]">
        <SectionIntro
          className="mb-[clamp(30px,4vw,52px)]"
          kicker="the standard"
          title="Four things we hold to"
          lead="A cheaper seat is only worth it if the work lands. These are the terms we run every placement against."
        />
      </div>

      <div className="u-wrap pb-[clamp(44px,5vw,72px)]">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {STANDARDS.map((item) => (
            <div key={item.number} className="rounded-lg bg-surface p-[clamp(20px,2.2vw,26px)]">
              <span className="u-num mb-4 block">{item.number}</span>
              <h3 className="u-heading mb-2.5 text-[21px] leading-tight">{item.title}</h3>
              <p className="text-[14.5px] leading-[1.65] text-muted">{item.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* A blue panel where the photo band used to be, on the same footprint.
          It points at the contact section rather than straight to /book: the
          reader is halfway down and still weighing it up, so the next step is
          the pitch at the foot of the page, not the form. */}
      <div className="u-wrap pb-[clamp(52px,6.5vw,96px)]">
        <div className="field-accent flex flex-col items-center gap-6 rounded-xl px-6 py-[clamp(44px,5.5vw,76px)] text-center">
          <h2 className="u-h2 max-w-[18ch]">Seen enough to put a number on it?</h2>
          <p className="max-w-[46ch] text-[16px] leading-[1.6] text-muted">
            Thirty minutes on your hours and your salary line, and you leave with the figure — whether or not you hire
            us.
          </p>
          <a href="#contact" className="btn btn-invert btn-mark mt-1 whitespace-nowrap px-7 py-3.5 text-[15px]">
            Book a strategy call
          </a>
        </div>
      </div>
    </section>
  );
}
