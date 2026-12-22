import { ArrowRight } from 'lucide-react';
import type { Product } from '../types/store';
import { formatEur } from '../utils/format';
import { ProductImage } from './ProductImage';

interface HeroProps {
  featuredProduct: Product;
  onInspectProduct: (product: Product) => void;
}

const TRUST_ITEMS = [
  {
    title: 'Spedizione gratuita',
    detail: 'Per tutti gli ordini sopra 120 € in Italia',
  },
  {
    title: 'Reso semplice 30 giorni',
    detail: 'Ritiro gratuito a domicilio senza penali',
  },
  {
    title: 'Garanzia 2 anni',
    detail: 'Riparazioni e ricambi dal laboratorio di Milano',
  },
  {
    title: 'Pagamento flessibile',
    detail: 'Carta, PayPal o contrassegno alla consegna',
  },
];

export function Hero({ featuredProduct, onInspectProduct }: HeroProps) {
  return (
    <section id="top" className="border-b border-[#E2E2DC] bg-[#F7F7F5]">
      <div className="mx-auto max-w-7xl px-6 py-10 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left editorial headline column */}
          <div className="flex flex-col justify-center lg:col-span-5">
            <p className="mb-4 text-xs font-medium tracking-wide text-[#5A5A55]">
              Collezione 2026 <span aria-hidden="true">·</span> Milano e Alpi
            </p>
            <h1 className="font-display text-balance text-[clamp(2.25rem,4vw,3.75rem)] leading-[1.06] font-extrabold tracking-tight text-[#141413]">
              Attrezzatura costruita per durare.
            </h1>
            <p className="mt-5 max-w-md text-base leading-relaxed text-[#5A5A55]">
              Scarpe con piastra in carbonio, protezioni alpine e strumenti per l’allenamento
              scelti da chi si allena ogni settimana.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-6">
              <a
                href="#catalogo"
                className="inline-flex h-12 shrink-0 items-center gap-2 whitespace-nowrap rounded-md bg-[#1D4ED8] px-6 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#1E40AF] focus-visible:outline-2 focus-visible:outline-offset-2"
              >
                <span>Esplora il catalogo</span>
                <ArrowRight className="h-4 w-4 stroke-[2]" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={() => onInspectProduct(featuredProduct)}
                className="shrink-0 cursor-pointer whitespace-nowrap text-sm font-semibold text-[#141413] underline underline-offset-4 transition-colors hover:text-[#1D4ED8]"
              >
                Vedi Strada Carbon Pro
              </button>
            </div>
          </div>

          {/* Right flagship product showcase */}
          <div className="lg:col-span-7">
            <button
              type="button"
              onClick={() => onInspectProduct(featuredProduct)}
              className="group relative block w-full cursor-pointer overflow-hidden rounded-lg bg-[#ECECE8] text-left focus-visible:outline-2 focus-visible:outline-offset-4 lg:h-full"
            >
              <div className="aspect-[4/3] w-full lg:h-full lg:min-h-[420px]">
                <ProductImage
                  src={featuredProduct.image}
                  alt={featuredProduct.imageAlt}
                  title={featuredProduct.name}
                  className="h-full w-full transition-transform duration-300 ease-out group-hover:scale-[1.02]"
                />
              </div>
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 bg-gradient-to-t from-black/75 via-black/35 to-transparent p-6 text-white">
                <div>
                  <p className="text-xs font-medium text-white/85">
                    {featuredProduct.category} <span aria-hidden="true">·</span> Prodotto di punta
                  </p>
                  <p className="font-display mt-1 text-lg font-bold tracking-tight sm:text-xl">
                    {featuredProduct.name}
                  </p>
                </div>
                <span className="shrink-0 whitespace-nowrap text-base font-semibold tabular-nums sm:text-lg">
                  {formatEur(featuredProduct.price)}
                </span>
              </div>
            </button>
          </div>
        </div>

        {/* Full-width 4-column hairline trust strip */}
        <div className="mt-12 grid grid-cols-1 gap-6 border-t border-[#E2E2DC] pt-8 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4 lg:gap-8">
          {TRUST_ITEMS.map((item) => (
            <div key={item.title}>
              <p className="text-sm font-semibold text-[#141413]">{item.title}</p>
              <p className="mt-1 text-sm text-[#5A5A55]">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
