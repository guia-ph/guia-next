import Image from 'next/image';

import SectionIntro from '@/components/ui/SectionIntro';
import { STANDARDS } from '@/data';

/* Cell rules, written out per position rather than derived: the grid runs
   1 → 2 → 4 columns, so which edge carries a rule changes at every step. */
const CELL_CLASSES = [
  'sm:pr-6',
  'border-t border-divider sm:border-t-0 sm:border-l sm:pl-6 lg:pr-6',
  'border-t border-divider sm:pr-6 lg:border-t-0 lg:border-l lg:pl-6',
  'border-t border-divider sm:border-l sm:pl-6 lg:border-t-0',
];

export default function Standard() {
  return (
    <section id="standard" className="border-t border-divider">
      <div className="u-wrap pt-[clamp(40px,5vw,70px)]">
        <SectionIntro
          className="mb-[clamp(28px,4vw,46px)]"
          kicker="the standard"
          title="Four things we hold to"
          lead="A cheaper seat is only worth it if the work lands. These are the terms we run every placement against."
        />
      </div>

      <div className="u-wrap pb-[clamp(40px,5vw,72px)]">
        <div className="grid border-t border-ink sm:grid-cols-2 lg:grid-cols-4">
          {STANDARDS.map((item, i) => (
            <div key={item.number} className={`pb-[30px] pt-[26px] ${CELL_CLASSES[i]}`}>
              <p className="u-num mb-[18px]">{item.number}</p>
              <h3 className="u-heading mb-2.5 text-[23px] uppercase leading-[1.05]">{item.title}</h3>
              <p className="ink-68 text-[14px] leading-[1.6]">{item.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* The source file is only 480×270, so it is upscaled across the band —
          swap in a wider original when one exists. */}
      <figure className="duotone border-y border-divider">
        <Image
          src="/images/hands_v2.jpg"
          alt="Guia team at work"
          width={480}
          height={270}
          sizes="100vw"
          className="h-[clamp(180px,26vw,320px)] w-full object-cover"
        />
      </figure>
    </section>
  );
}
