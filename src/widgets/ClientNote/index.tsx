import Marks from '@/components/ui/Marks';
import { CLIENT_NOTE } from '@/data';

export default function ClientNote() {
  return (
    <section className="border-t border-divider">
      <div className="u-wrap grid items-end gap-[clamp(28px,4vw,64px)] py-[clamp(44px,5.5vw,80px)] lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
        <div>
          <p className="u-kicker mb-[22px]">on record</p>
          <blockquote className="u-heading text-[clamp(26px,3.4vw,46px)] leading-[1.06] tracking-[-0.01em]">
            “{CLIENT_NOTE.quote}”
          </blockquote>
          <div className="mt-7 flex flex-wrap items-baseline gap-3.5 border-t border-ink pt-3.5">
            <span className="u-heading text-[16px] uppercase tracking-[0.1em]">{CLIENT_NOTE.author}</span>
            <span className="ink-55 text-[14px]">{CLIENT_NOTE.position}</span>
          </div>
        </div>

        <div className="blueprint p-[22px]">
          <Marks />
          <dl className="grid grid-cols-[92px_minmax(0,1fr)] gap-x-4 text-[14px] sm:grid-cols-[110px_minmax(0,1fr)]">
            {CLIENT_NOTE.spec.map((row, i) => (
              <div key={row.label} className="col-span-2 grid grid-cols-subgrid">
                <dt
                  className={`u-label py-2.5 tracking-[0.18em] ${
                    i < CLIENT_NOTE.spec.length - 1 ? 'border-b border-divider' : ''
                  }`}
                >
                  {row.label}
                </dt>
                <dd
                  className={`u-heading py-[7px] text-[18px] ${
                    i < CLIENT_NOTE.spec.length - 1 ? 'border-b border-divider' : ''
                  }`}
                >
                  {row.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
