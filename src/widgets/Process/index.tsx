import Image from 'next/image';

import ProcessScene from '@/components/ui/ProcessScene';
import { PROCESS_STEPS } from '@/data';

export default function Process() {
  return (
    <section
      id="process"
      className="u-wrap grid items-start gap-[clamp(30px,4vw,64px)] py-[clamp(52px,6.5vw,96px)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.45fr)]"
    >
      <div className="lg:sticky lg:top-[108px]">
        <p className="u-kicker mb-4">process</p>
        <h2 className="u-h2 mb-5">
          Call to
          <br />
          seat filled
        </h2>
        <p className="mb-7 max-w-[34ch] text-[15.5px] leading-[1.65] text-muted">
          Four steps, roughly three weeks. Nothing you have to manage in between.
        </p>
        {/* 2:3 source in a 4:5 frame, so object-cover trims the blinds above
            and the table below and leaves the group centred. */}
        <figure className="duotone shadow-soft">
          <Image
            src="/images/team-review.jpg"
            alt="Four colleagues gathered around a laptop, reviewing work together"
            width={1333}
            height={2000}
            sizes="(max-width: 1024px) 100vw, 40vw"
            className="aspect-[4/5] w-full object-cover"
          />
        </figure>
        <figcaption className="u-figure-caption mt-3.5">A staffed team, mid-week</figcaption>
      </div>

      {/* Two up at lg so each scene gets a box it can fill; the steps still
          read in order down the column pairs. */}
      <ol className="grid gap-3.5 sm:grid-cols-2">
        {PROCESS_STEPS.map((step) => (
          <li
            key={step.number}
            className="blueprint flex flex-col bg-surface p-[clamp(22px,2.4vw,30px)] transition-[transform,box-shadow] duration-200 ease-ease hover:-translate-y-1 hover:shadow-lift"
          >
            <ProcessScene step={step.number} />
            <span className="u-num mb-3 block">{step.number}</span>
            <h3 className="u-h3 mb-3">{step.title}</h3>
            <p className="text-[15px] leading-[1.65] text-muted">{step.description}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
