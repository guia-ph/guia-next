import SectionIntro from '@/components/ui/SectionIntro';
import { SERVICES } from '@/data';

export default function Services() {
  return (
    <section id="services" className="border-t border-divider">
      <div className="u-wrap py-[clamp(44px,5.5vw,80px)]">
        <SectionIntro
          className="mb-[clamp(26px,3.5vw,44px)]"
          kicker="services"
          title={
            <>
              Engineering
              <br />& operations
            </>
          }
          lead="Two benches on one contract. Engineers who ship against your board, and operators who run the systems around the build. Hire from either, or both, at the same rate structure."
        />

        <div className="border-t border-ink">
          {SERVICES.map((service, i) => (
            <div
              key={service.number}
              className={`grid grid-cols-[44px_minmax(0,1fr)] gap-x-5 lg:grid-cols-[72px_minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-x-[clamp(20px,3vw,48px)] ${
                i > 0 ? 'border-t border-divider' : ''
              }`}
            >
              <div className="u-num pb-2 pt-7 lg:pb-[34px]">{service.number}</div>
              <div className="pb-4 pt-7 lg:pb-[34px]">
                <h3 className="u-h3 mb-2.5">{service.title}</h3>
                <p className="ink-72 text-[15px] leading-[1.65]">{service.description}</p>
              </div>
              <div className="col-span-2 flex flex-wrap content-start gap-2 pb-8 lg:col-span-1 lg:pb-[34px] lg:pt-7">
                {service.tags.map((tag) => (
                  <span key={tag} className="tag tag-outline">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
