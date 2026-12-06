import Image from 'next/image';
import Link from 'next/link';

import Marks from '@/components/ui/Marks';
import { CONTACT_SPECS } from '@/data';

export default function Contact() {
  return (
    <section id="contact" className="border-t border-ink">
      <div className="u-wrap grid items-start gap-[clamp(28px,4vw,64px)] py-[clamp(44px,5.5vw,80px)] lg:grid-cols-2">
        <div>
          <p className="u-kicker mb-[18px]">next step</p>
          <h2 className="u-heading mb-5 text-[clamp(32px,5vw,72px)] uppercase leading-[0.94] tracking-[-0.015em]">
            Thirty minutes,
            <br />
            one number.
          </h2>
          <p className="ink-72 mb-7 max-w-[44ch] text-[16px] leading-[1.6]">
            Bring the roles you&rsquo;re thinking about and your current salary line. You&rsquo;ll leave the call
            knowing what the same work costs through Guia — and what it would take to start.
          </p>
          <Link
            href="/book"
            className="btn btn-primary btn-mark blueprint whitespace-nowrap px-[26px] py-[15px] text-[13px]"
          >
            Book a strategy call
            <Marks />
          </Link>

          {/* Cut-outs standing on the rule: both files are reframed to the same
              head-to-frame ratio, so matching their height matches the faces.
              They are cropped at the chest, and the rule is what makes that
              read as a baseline rather than a severed edge. */}
          <div className="mt-[clamp(30px,4vw,48px)] flex items-end border-b border-divider">
            <Image
              src="/images/team-1.webp"
              alt="A member of the Guia team in a dark suit"
              width={660}
              height={880}
              sizes="105px"
              className="h-[clamp(104px,12vw,140px)] w-auto"
            />
            <Image
              src="/images/team-2.webp"
              alt="A member of the Guia team in a grey blazer"
              width={660}
              height={880}
              sizes="105px"
              className="-ml-[clamp(10px,1.4vw,18px)] h-[clamp(104px,12vw,140px)] w-auto"
            />
          </div>
        </div>

        <dl className="border-t border-divider">
          {CONTACT_SPECS.map((row) => (
            <div
              key={row.label}
              className="grid gap-x-5 border-b border-divider py-[18px] sm:grid-cols-[130px_minmax(0,1fr)]"
            >
              <dt className="u-label pt-1 tracking-[0.18em]">{row.label}</dt>
              <dd className="u-heading text-[22px] leading-[1.15]">
                {row.href ? (
                  <a href={row.href} className="u-link break-words">
                    {row.value}
                  </a>
                ) : (
                  row.value
                )}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
