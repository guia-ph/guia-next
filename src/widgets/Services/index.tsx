import SectionIntro from '@/components/ui/SectionIntro';
import { SERVICES } from '@/data';

export default function Services() {
  return (
    <section id="services" className="border-t border-divider">
      <div className="u-wrap py-[clamp(52px,6.5vw,96px)]">
        <SectionIntro
          className="mb-[clamp(30px,4vw,52px)]"
          kicker="services"
          title={
            <>
              Engineering
              <br />& operations
            </>
          }
          lead="Two benches on one contract. Engineers who ship against your board, and operators who run the systems around the build. Hire from either, or both, at the same rate structure."
        />

        <div className="grid gap-4 lg:grid-cols-3">
          {SERVICES.map((service) => (
            /* The card lifts into its own shadow on hover — the same press
               language as the buttons, run in reverse. */
            <article
              key={service.number}
              className="blueprint group flex flex-col bg-surface p-[clamp(22px,2.4vw,30px)] transition-[transform,box-shadow] duration-200 ease-ease hover:-translate-y-1.5 hover:shadow-lift"
            >
              <span className="u-num mb-5">{service.number}</span>
              <h3 className="u-h3 mb-3">{service.title}</h3>
              <p className="mb-6 text-[15px] leading-[1.65] text-muted">{service.description}</p>
              <ul className="mt-auto flex flex-wrap gap-1.5">
                {service.tags.map((tag) => (
                  <li
                    key={tag}
                    className="tag tag-outline transition-colors duration-200 ease-ease group-hover:border-accent-300 group-hover:text-accent-700"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
