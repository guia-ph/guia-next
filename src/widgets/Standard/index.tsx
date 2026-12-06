import Image from 'next/image';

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

      {/* A 3:2 source in a band that reaches 6:1, so the vertical crop is
          severe. The figures start at 32.5% of the frame — everything above is
          bare wall — and their faces run to roughly 57%, so the window is held
          at 45% rather than centred. Past ~1900px wide the band is shorter than
          the faces are tall and the crop begins to bite; a wider original would
          be the fix, this one upscales from 1264px. */}
      <div className="u-wrap pb-[clamp(44px,5vw,72px)]">
        <figure className="duotone">
          <Image
            src="/images/team-lineup.jpg"
            alt="A team standing shoulder to shoulder, turned towards the camera"
            width={1264}
            height={842}
            sizes="100vw"
            className="h-[clamp(180px,26vw,320px)] w-full object-cover object-[center_45%]"
          />
        </figure>
      </div>
    </section>
  );
}
