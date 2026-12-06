import Link from 'next/link';

import { CONTACT_SPECS } from '@/data';

export default function Contact() {
  return (
    <section id="contact" className="border-t border-divider">
      {/* No panel around this one: it is the last thing on the page, and a card
          here boxed the closing pitch in when it should read as the page
          itself. The details beside it are plain rows on hairlines for the
          same reason — no fill, no shadow, nothing to enclose them. */}
      <div className="u-wrap grid items-start gap-[clamp(28px,4vw,56px)] py-[clamp(52px,6.5vw,96px)] lg:grid-cols-2">
        <div>
          <p className="u-kicker mb-6">next step</p>
          <h2 className="u-h2 mb-5">
            Thirty minutes,
            <br />
            one number.
          </h2>
          <p className="mb-9 max-w-[44ch] text-[16px] leading-[1.65] text-muted">
            Bring the roles you&rsquo;re thinking about and your current salary line. You&rsquo;ll leave the call
            knowing what the same work costs through Guia — and what it would take to start.
          </p>
          <Link href="/book" className="btn btn-primary btn-mark whitespace-nowrap px-7 py-3.5 text-[15px]">
            Book a strategy call
          </Link>
        </div>

        <dl className="grid border-t border-divider">
          {CONTACT_SPECS.map((row) => (
            <div
              key={row.label}
              className="grid gap-x-5 border-b border-divider py-[18px] sm:grid-cols-[112px_minmax(0,1fr)] sm:items-baseline"
            >
              <dt className="u-label mb-1.5 sm:mb-0">{row.label}</dt>
              <dd className="u-heading text-[18px] leading-snug">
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
