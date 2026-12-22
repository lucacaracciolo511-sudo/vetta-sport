import { CRAFTSMANSHIP_PILLARS, TESTIMONIALS } from '../data/products';

export function CraftsmanshipSection() {
  return (
    <section
      id="qualita"
      className="scroll-mt-20 border-t border-[#E2E2DC] bg-[#ECECE8]/65 py-16 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-[#5A5A55]">
            Standard costruttivo <span aria-hidden="true">·</span> Laboratorio Milano
          </p>
          <h2 className="font-display mt-3 text-balance text-3xl font-bold tracking-tight text-[#141413] lg:text-4xl">
            Costruiti per la prestazione reale, stagione dopo stagione.
          </h2>
        </div>

        {/* 3 editorial numbered pillars */}
        <div className="mt-12 grid grid-cols-1 gap-8 border-t border-[#D8D8D1] pt-10 md:grid-cols-3 md:gap-10">
          {CRAFTSMANSHIP_PILLARS.map((pillar) => (
            <div key={pillar.number}>
              <h3 className="font-display text-lg font-bold text-[#141413]">
                {pillar.number} {pillar.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#5A5A55]">{pillar.body}</p>
            </div>
          ))}
        </div>

        {/* Adjacent attributed athlete testimonials */}
        <div className="mt-16 grid grid-cols-1 gap-8 border-t border-[#D8D8D1] pt-12 md:grid-cols-2 md:gap-12">
          {TESTIMONIALS.map((item) => (
            <figure key={item.id} className="flex flex-col justify-between">
              <blockquote className="text-base leading-relaxed text-[#141413] lg:text-lg">
                “{item.quote}”
              </blockquote>
              <figcaption className="mt-6 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-[#5A5A55]">
                <span className="font-semibold text-[#141413]">{item.author}</span>
                <span aria-hidden="true">·</span>
                <span>{item.role}</span>
                <span aria-hidden="true">·</span>
                <span>{item.location}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
