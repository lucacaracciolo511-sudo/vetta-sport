import { useEffect } from 'react';
import { Heart, Plus, Trash2, X } from 'lucide-react';
import type { Product } from '../types/store';
import { formatEur } from '../utils/format';
import { ProductImage } from './ProductImage';

interface WishlistDrawerProps {
  isOpen: boolean;
  products: Product[];
  onClose: () => void;
  onRemove: (productId: string) => void;
  onAddToCart: (product: Product) => void;
  onInspectProduct: (product: Product) => void;
}

export function WishlistDrawer({
  isOpen,
  products,
  onClose,
  onRemove,
  onAddToCart,
  onInspectProduct,
}: WishlistDrawerProps) {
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

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="wishlist-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="flex h-full w-full max-w-md flex-col bg-[#F7F7F5] shadow-2xl">
        <div className="flex h-16 shrink-0 items-center justify-between border-b border-[#E2E2DC] px-6">
          <h2 id="wishlist-title" className="font-display text-lg font-bold text-[#141413]">
            Preferiti salvati
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Chiudi preferiti"
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-md text-[#141413] transition-colors hover:bg-[#ECECE8]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-4">
          {products.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-12 text-center">
              <Heart
                className="h-10 w-10 stroke-[1.5] text-[#5A5A55]"
                aria-hidden="true"
              />
              <p className="font-display mt-4 text-lg font-bold text-[#141413]">
                Nessun articolo salvato
              </p>
              <p className="mt-2 max-w-xs text-sm text-[#5A5A55]">
                Premi l’icona del cuore su un articolo del catalogo per ritrovarlo qui.
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-[#E2E2DC]">
              {products.map((product) => (
                <li key={product.id} className="flex gap-4 py-5 first:pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onInspectProduct(product);
                    }}
                    className="h-20 w-24 shrink-0 cursor-pointer overflow-hidden rounded-md bg-[#ECECE8]"
                  >
                    <ProductImage
                      src={product.image}
                      alt={product.imageAlt}
                      title={product.name}
                      className="h-full w-full"
                    />
                  </button>
                  <div className="flex flex-1 flex-col">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-sm font-semibold text-[#141413]">
                          {product.name}
                        </p>
                        <p className="mt-0.5 text-xs text-[#5A5A55]">
                          {product.category} <span aria-hidden="true">·</span>{' '}
                          <span className="tabular-nums">{formatEur(product.price)}</span>
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemove(product.id)}
                        aria-label={`Rimuovi ${product.name} dai preferiti`}
                        className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded text-[#5A5A55] transition-colors hover:bg-[#ECECE8] hover:text-[#141413]"
                      >
                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={() => onAddToCart(product)}
                      className="mt-3 inline-flex h-9 w-fit cursor-pointer items-center gap-1.5 rounded-md bg-[#141413] px-3.5 text-xs font-semibold text-white transition-colors hover:bg-[#1D4ED8]"
                    >
                      <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Aggiungi al carrello</span>
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
