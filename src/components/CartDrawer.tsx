import { useEffect } from 'react';
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import type { CartItem, Product } from '../types/store';
import {
  computeShippingCost,
  formatEur,
  FREE_SHIPPING_THRESHOLD,
} from '../utils/format';
import { ProductImage } from './ProductImage';

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  products: Product[];
  onClose: () => void;
  onUpdateQuantity: (productId: string, variant: string, delta: number) => void;
  onRemoveItem: (productId: string, variant: string) => void;
  onProceedToCheckout: () => void;
}

export function CartDrawer({
  isOpen,
  items,
  products,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onProceedToCheckout,
}: CartDrawerProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const detailedItems = items
    .map((item) => {
      const product = products.find((p) => p.id === item.productId);
      if (!product) return null;
      return { ...item, product };
    })
    .filter((entry): entry is CartItem & { product: Product } => entry !== null);

  const subtotal = detailedItems.reduce(
    (sum, entry) => sum + entry.product.price * entry.quantity,
    0,
  );
  const shipping = computeShippingCost(subtotal, 'standard');
  const remainingForFree = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const progressPercent = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);
  const total = subtotal + shipping;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cart-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="flex h-full w-full max-w-md flex-col bg-[#F7F7F5] shadow-2xl">
        {/* Drawer header */}
        <div className="flex h-16 shrink-0 items-center justify-between border-b border-[#E2E2DC] px-6">
          <h2 id="cart-title" className="font-display text-lg font-bold text-[#141413]">
            Carrello
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Chiudi carrello"
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-md text-[#141413] transition-colors hover:bg-[#ECECE8]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Free shipping indicator */}
        {detailedItems.length > 0 && (
          <div className="border-b border-[#E2E2DC] bg-white px-6 py-4">
            <p className="text-xs font-medium text-[#141413] tabular-nums">
              {remainingForFree === 0
                ? 'Hai sbloccato la spedizione standard gratuita.'
                : `Aggiungi ${formatEur(remainingForFree)} per la spedizione gratuita.`}
            </p>
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#ECECE8]">
              <div
                className="h-full bg-[#1D4ED8] transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>
        )}

        {/* Itemized list */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {detailedItems.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-12 text-center">
              <ShoppingBag
                className="h-10 w-10 stroke-[1.5] text-[#5A5A55]"
                aria-hidden="true"
              />
              <p className="font-display mt-4 text-lg font-bold text-[#141413]">
                Il tuo carrello è vuoto
              </p>
              <p className="mt-2 max-w-xs text-sm text-[#5A5A55]">
                Esplora il catalogo tecnico e aggiungi gli articoli che desideri acquistare.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-6 inline-flex h-10 cursor-pointer items-center rounded-md bg-[#141413] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#1D4ED8]"
              >
                Torna al catalogo
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-[#E2E2DC]">
              {detailedItems.map(({ product, variant, quantity }) => (
                <li
                  key={`${product.id}-${variant}`}
                  className="flex gap-4 py-5 first:pt-2"
                >
                  <div className="h-20 w-24 shrink-0 overflow-hidden rounded-md bg-[#ECECE8]">
                    <ProductImage
                      src={product.image}
                      alt={product.imageAlt}
                      title={product.name}
                      className="h-full w-full"
                    />
                  </div>
                  <div className="flex flex-1 flex-col">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-sm font-semibold text-[#141413]">
                          {product.name}
                        </p>
                        <p className="mt-0.5 text-xs text-[#5A5A55]">
                          {product.variantLabel}: {variant}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(product.id, variant)}
                        aria-label={`Rimuovi ${product.name}`}
                        className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded text-[#5A5A55] transition-colors hover:bg-[#ECECE8] hover:text-[#141413]"
                      >
                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>

                    <div className="mt-3 flex items-center justify-between gap-3">
                      <div className="inline-flex h-9 items-center rounded-md border border-[#E2E2DC] bg-white">
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(product.id, variant, -1)}
                          aria-label="Riduci quantità"
                          className="flex h-full w-8 cursor-pointer items-center justify-center text-[#141413] hover:bg-[#ECECE8]"
                        >
                          <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                        <span className="w-7 text-center text-xs font-semibold text-[#141413] tabular-nums">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(product.id, variant, 1)}
                          aria-label="Aumenta quantità"
                          className="flex h-full w-8 cursor-pointer items-center justify-center text-[#141413] hover:bg-[#ECECE8]"
                        >
                          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                      <span className="text-sm font-semibold text-[#141413] tabular-nums">
                        {formatEur(product.price * quantity)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Summary footer */}
        {detailedItems.length > 0 && (
          <div className="shrink-0 border-t border-[#E2E2DC] bg-white px-6 py-5">
            <dl className="space-y-2 text-sm">
              <div className="flex items-center justify-between text-[#5A5A55]">
                <dt>Subtotale</dt>
                <dd className="font-medium text-[#141413] tabular-nums">
                  {formatEur(subtotal)}
                </dd>
              </div>
              <div className="flex items-center justify-between text-[#5A5A55]">
                <dt>Spedizione standard</dt>
                <dd className="font-medium text-[#141413] tabular-nums">
                  {shipping === 0 ? 'Gratuita' : formatEur(shipping)}
                </dd>
              </div>
              <div className="flex items-center justify-between border-t border-[#E2E2DC] pt-3 text-base font-bold text-[#141413]">
                <dt>Totale stimato</dt>
                <dd className="tabular-nums">{formatEur(total)}</dd>
              </div>
            </dl>
            <p className="mt-2 text-xs text-[#5A5A55]">
              Codici sconto e metodi di pagamento disponibili al passaggio successivo.
            </p>
            <button
              type="button"
              onClick={onProceedToCheckout}
              className="mt-4 inline-flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-md bg-[#1D4ED8] px-6 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#1E40AF]"
            >
              <span>Procedi al pagamento</span>
              <ArrowRight className="h-4 w-4 stroke-[2]" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
