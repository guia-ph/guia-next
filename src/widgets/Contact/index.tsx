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
