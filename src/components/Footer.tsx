interface FooterProps {
  onOpenCart: () => void;
  onOpenOrders: () => void;
  onOpenWishlist: () => void;
}

export function Footer({ onOpenCart, onOpenOrders, onOpenWishlist }: FooterProps) {
  return (
    <footer className="bg-[#141413] text-[#F7F7F5]">
      <div className="mx-auto max-w-7xl px-6 py-14 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-display text-xl font-extrabold tracking-tight text-white">
              Vetta Sport
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-neutral-400">
              Attrezzatura tecnica e abbigliamento sportivo essenziale. Progettati a Milano,
              testati tra strada e alta montagna.
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="text-sm font-semibold text-white">Negozio</p>
            <ul className="mt-3 space-y-2.5 text-sm text-neutral-400">
              <li>
                <a href="#catalogo" className="transition-colors hover:text-white">
                  Catalogo tecnico
                </a>
              </li>
              <li>
                <a href="#qualita" className="transition-colors hover:text-white">
                  Materiali e qualità
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenWishlist}
                  className="cursor-pointer transition-colors hover:text-white"
                >
                  Preferiti salvati
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenOrders}
                  className="cursor-pointer transition-colors hover:text-white"
                >
                  Storico ordini
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="text-sm font-semibold text-white">Assistenza e pagamenti</p>
            <p className="mt-3 text-sm text-neutral-400">
              Via Solferino 42, 20121 Milano MI <span aria-hidden="true">·</span>{' '}
              info@vettasport.it
            </p>
            <p className="mt-3 text-sm text-neutral-400">
              Metodi accettati: Visa <span aria-hidden="true">·</span> Mastercard{' '}
              <span aria-hidden="true">·</span> PayPal <span aria-hidden="true">·</span>{' '}
              Contrassegno
            </p>
            <button
              type="button"
              onClick={onOpenCart}
              className="mt-4 cursor-pointer text-sm font-medium text-white underline underline-offset-4 transition-colors hover:text-neutral-300"
            >
              Apri carrello
            </button>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-8 text-xs text-neutral-400 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Vetta Sport S.r.l. — Tutti i diritti riservati.</p>
          <p>
            Ambiente dimostrativo: gli ordini e i pagamenti sono simulati senza addebiti reali.
          </p>
        </div>
      </div>
    </footer>
  );
}
