import { useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';

interface HeaderProps {
  cartCount: number;
  wishlistCount: number;
  ordersCount: number;
  onOpenCart: () => void;
  onOpenWishlist: () => void;
  onOpenOrders: () => void;
}

export function Header({
  cartCount,
  wishlistCount,
  ordersCount,
  onOpenCart,
  onOpenWishlist,
  onOpenOrders,
}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = (action: () => void) => {
    setMobileOpen(false);
    action();
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#E2E2DC] bg-[#F7F7F5]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-6 lg:px-8">
        {/* Zone 1: Single-element brand wordmark */}
        <a
          href="#top"
          className="font-display shrink-0 whitespace-nowrap text-xl font-extrabold tracking-tight text-[#141413] transition-opacity hover:opacity-75 focus-visible:outline-2 focus-visible:outline-offset-4"
        >
          Vetta Sport
        </a>

        {/* Zone 2: 4 concise single-line text links */}
        <nav
          aria-label="Navigazione principale"
          className="hidden items-center gap-7 md:flex"
        >
          <a
            href="#catalogo"
            className="shrink-0 whitespace-nowrap text-sm font-medium text-[#5A5A55] transition-colors hover:text-[#141413] hover:underline hover:underline-offset-4"
          >
            Catalogo
          </a>
          <a
            href="#qualita"
            className="shrink-0 whitespace-nowrap text-sm font-medium text-[#5A5A55] transition-colors hover:text-[#141413] hover:underline hover:underline-offset-4"
          >
            Qualità
          </a>
          <button
            type="button"
            onClick={onOpenWishlist}
            className="shrink-0 cursor-pointer whitespace-nowrap text-sm font-medium text-[#5A5A55] transition-colors hover:text-[#141413] hover:underline hover:underline-offset-4 tabular-nums"
          >
            {wishlistCount > 0 ? `Preferiti (${wishlistCount})` : 'Preferiti'}
          </button>
          <button
            type="button"
            onClick={onOpenOrders}
            className="shrink-0 cursor-pointer whitespace-nowrap text-sm font-medium text-[#5A5A55] transition-colors hover:text-[#141413] hover:underline hover:underline-offset-4 tabular-nums"
          >
            {ordersCount > 0 ? `Ordini (${ordersCount})` : 'Ordini'}
          </button>
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={onOpenCart}
            className="inline-flex h-10 shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-md bg-[#141413] px-4 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#1D4ED8] focus-visible:outline-2 focus-visible:outline-offset-2 tabular-nums"
          >
            <ShoppingBag className="h-4 w-4 stroke-[2]" aria-hidden="true" />
            <span>Carrello ({cartCount})</span>
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Chiudi menu' : 'Apri menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-md border border-[#E2E2DC] text-[#141413] transition-colors hover:bg-[#ECECE8] md:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile navigation dropdown */}
      {mobileOpen && (
        <nav
          aria-label="Navigazione mobile"
          className="border-t border-[#E2E2DC] bg-[#F7F7F5] px-6 py-4 md:hidden"
        >
          <div className="flex flex-col gap-1">
            <a
              href="#catalogo"
              onClick={() => setMobileOpen(false)}
              className="flex min-h-[44px] items-center text-sm font-medium text-[#141413]"
            >
              Catalogo
            </a>
            <a
              href="#qualita"
              onClick={() => setMobileOpen(false)}
              className="flex min-h-[44px] items-center text-sm font-medium text-[#141413]"
            >
              Qualità
            </a>
            <button
              type="button"
              onClick={() => handleNavClick(onOpenWishlist)}
              className="flex min-h-[44px] cursor-pointer items-center text-left text-sm font-medium text-[#141413] tabular-nums"
            >
              {wishlistCount > 0 ? `Preferiti (${wishlistCount})` : 'Preferiti'}
            </button>
            <button
              type="button"
              onClick={() => handleNavClick(onOpenOrders)}
              className="flex min-h-[44px] cursor-pointer items-center text-left text-sm font-medium text-[#141413] tabular-nums"
            >
              {ordersCount > 0 ? `Ordini (${ordersCount})` : 'Ordini'}
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
