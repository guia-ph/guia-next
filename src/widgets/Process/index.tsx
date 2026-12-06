import Image from 'next/image';

import Marks from '@/components/ui/Marks';
import { PROCESS_STEPS } from '@/data';

export default function Process() {
  return (
    <section
      id="process"
      className="u-wrap grid items-start gap-[clamp(28px,4vw,64px)] py-[clamp(44px,5.5vw,80px)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.45fr)]"
    >
      <div className="lg:sticky lg:top-[84px]">
        <p className="u-kicker mb-3.5">process</p>
        <h2 className="u-h2 mb-5">
          Call to
          <br />
          seat filled
        </h2>
        <p className="ink-68 mb-[26px] max-w-[34ch] text-[15px] leading-[1.6]">
          Four steps, roughly three weeks. Nothing you have to manage in between.
        </p>
        <figure className="blueprint duotone">
          <Marks />
          {/* 2:3 source in a 4:5 frame, so object-cover trims the blinds above
              and the table below and leaves the group centred. */}
          <Image
            src="/images/team-review.jpg"
            alt="Four colleagues gathered around a laptop, reviewing work together"
            width={1333}
            height={2000}
            sizes="(max-width: 1024px) 100vw, 40vw"
            className="aspect-[4/5] w-full object-cover"
          />
        </figure>
        <figcaption className="u-figure-caption mt-3">A staffed team, mid-week</figcaption>
      </div>

      <div className="border-t border-ink">
        {PROCESS_STEPS.map((step, i) => (
          <div
            key={step.number}
            className={`grid grid-cols-[44px_minmax(0,1fr)] lg:grid-cols-[76px_minmax(0,1fr)] ${
              i > 0 ? 'border-t border-divider' : ''
            }`}
          >
            <div className="u-num pb-[34px] pt-[26px]">{step.number}</div>
            <div className="pb-[34px] pt-[26px]">
              <h3 className="u-heading mb-2.5 text-[clamp(22px,2.4vw,32px)] uppercase leading-[1.02]">{step.title}</h3>
              <p className="ink-72 max-w-[58ch] text-[15px] leading-[1.65]">{step.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
