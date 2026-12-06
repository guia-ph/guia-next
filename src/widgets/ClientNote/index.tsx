import { CLIENT_NOTE } from '@/data';

export default function ClientNote() {
  return (
    <section className="border-t border-divider">
      <div className="u-wrap grid items-end gap-[clamp(28px,4vw,56px)] py-[clamp(52px,6.5vw,96px)] lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
        <div>
          <p className="u-kicker mb-6">on record</p>
          <blockquote className="u-display text-[clamp(26px,3.6vw,48px)] leading-[1.08]">
            &ldquo;{CLIENT_NOTE.quote}&rdquo;
          </blockquote>
          <div className="mt-8 flex flex-wrap items-baseline gap-3.5">
            <span className="u-heading text-[18px]">{CLIENT_NOTE.author}</span>
            <span className="text-[15px] text-muted">{CLIENT_NOTE.position}</span>
          </div>
        </div>

        <dl className="blueprint grid gap-4 bg-surface p-[clamp(22px,2.4vw,30px)]">
          {CLIENT_NOTE.spec.map((row) => (
            <div key={row.label}>
              <dt className="u-label mb-1.5">{row.label}</dt>
              <dd className="u-heading text-[19px]">{row.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
