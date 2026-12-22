import { useEffect, useState } from 'react';
import { Heart, Minus, Plus, X } from 'lucide-react';
import type { Product } from '../types/store';
import { formatEur } from '../utils/format';
import { ProductImage } from './ProductImage';

interface ProductDetailModalProps {
  product: Product | null;
  isWishlisted: boolean;
  onClose: () => void;
  onToggleWishlist: (productId: string) => void;
  onAddToCart: (product: Product, variant: string, quantity: number) => void;
}

export function ProductDetailModal({
  product,
  isWishlisted,
  onClose,
  onToggleWishlist,
  onAddToCart,
}: ProductDetailModalProps) {
  const [selectedVariant, setSelectedVariant] = useState<string>('');
  const [quantity, setQuantity] = useState<number>(1);

  useEffect(() => {
    if (product) {
      setSelectedVariant(product.variants[Math.min(2, product.variants.length - 1)] || product.variants[0]);
      setQuantity(1);
    }
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [product, onClose]);

  if (!product) return null;

  const handleAdd = () => {
    onAddToCart(product, selectedVariant, quantity);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-[2px] sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdp-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-lg bg-[#F7F7F5] shadow-2xl">
        {/* Close button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Chiudi scheda prodotto"
          className="absolute top-4 right-4 z-10 flex h-10 w-10 cursor-pointer items-center justify-center rounded-md border border-[#E2E2DC] bg-white/95 text-[#141413] transition-colors hover:bg-[#ECECE8]"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>

        <div className="overflow-y-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left image gallery */}
            <div className="bg-[#ECECE8] lg:col-span-6">
              <div className="aspect-[4/3] w-full lg:sticky lg:top-0 lg:aspect-auto lg:h-full lg:min-h-[520px]">
                <ProductImage
                  src={product.image}
                  alt={product.imageAlt}
                  title={product.name}
                  className="h-full w-full"
                />
              </div>
            </div>

            {/* Right contiguous purchase module */}
            <div className="flex flex-col p-6 sm:p-8 lg:col-span-6 lg:p-10">
              <div className="flex flex-wrap items-center gap-2 pr-10 text-xs text-[#5A5A55]">
                <span>{product.category}</span>
                <span aria-hidden="true">·</span>
                <span>{product.sku}</span>
                <span aria-hidden="true">·</span>
                <span>{product.availability}</span>
              </div>

              <h2
                id="pdp-title"
                className="font-display mt-3 text-balance text-2xl font-bold tracking-tight text-[#141413] sm:text-3xl"
              >
                {product.name}
              </h2>

              <p className="mt-3 text-2xl font-semibold text-[#141413] tabular-nums">
                {formatEur(product.price)}
              </p>

              <p className="mt-4 text-sm leading-relaxed text-[#5A5A55] sm:text-base">
                {product.description}
              </p>

              {/* Variant selector */}
              <div className="mt-7">
                <p className="text-sm font-semibold text-[#141413]">
                  {product.variantLabel}:{' '}
                  <span className="font-normal text-[#5A5A55]">{selectedVariant}</span>
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {product.variants.map((variant) => {
                    const isSelected = selectedVariant === variant;
                    return (
                      <button
                        key={variant}
                        type="button"
                        onClick={() => setSelectedVariant(variant)}
                        aria-pressed={isSelected}
                        className={`min-h-[40px] cursor-pointer whitespace-nowrap rounded-md border px-3.5 text-sm font-medium transition-colors duration-150 ${
                          isSelected
                            ? 'border-[#141413] bg-[#141413] text-white'
                            : 'border-[#E2E2DC] bg-white text-[#141413] hover:border-[#141413]'
                        }`}
                      >
                        {variant}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Quantity & primary action row */}
              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                <div className="inline-flex h-12 shrink-0 items-center justify-between rounded-md border border-[#E2E2DC] bg-white sm:w-32">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Diminuisci quantità"
                    className="flex h-full w-10 cursor-pointer items-center justify-center text-[#141413] transition-colors hover:bg-[#ECECE8]"
                  >
                    <Minus className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <span className="text-sm font-semibold text-[#141413] tabular-nums">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                    aria-label="Aumenta quantità"
                    className="flex h-full w-10 cursor-pointer items-center justify-center text-[#141413] transition-colors hover:bg-[#ECECE8]"
                  >
                    <Plus className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleAdd}
                  className="inline-flex h-12 flex-1 cursor-pointer items-center justify-center whitespace-nowrap rounded-md bg-[#1D4ED8] px-6 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#1E40AF] tabular-nums"
                >
                  Aggiungi al carrello · {formatEur(product.price * quantity)}
                </button>

                <button
                  type="button"
                  onClick={() => onToggleWishlist(product.id)}
                  aria-label={isWishlisted ? 'Rimuovi dai preferiti' : 'Salva nei preferiti'}
                  aria-pressed={isWishlisted}
                  className={`inline-flex h-12 w-full shrink-0 cursor-pointer items-center justify-center gap-2 rounded-md border text-sm font-medium transition-colors sm:w-12 ${
                    isWishlisted
                      ? 'border-[#141413] bg-[#141413] text-white'
                      : 'border-[#E2E2DC] bg-white text-[#141413] hover:border-[#141413]'
                  }`}
                >
                  <Heart
                    className={`h-4 w-4 ${isWishlisted ? 'fill-current' : ''}`}
                    aria-hidden="true"
                  />
                  <span className="sm:hidden">
                    {isWishlisted ? 'Salvato nei preferiti' : 'Salva nei preferiti'}
                  </span>
                </button>
              </div>

              <p className="mt-4 text-xs text-[#5A5A55]">
                Spedizione gratuita sopra 120 € <span aria-hidden="true">·</span> Reso gratuito
                entro 30 giorni <span aria-hidden="true">·</span> Garanzia 2 anni
              </p>

              {/* Technical specs */}
              <div className="mt-8 border-t border-[#E2E2DC] pt-6">
                <h3 className="text-sm font-semibold text-[#141413]">Specifiche tecniche</h3>
                <dl className="mt-3 divide-y divide-[#E2E2DC] text-sm">
                  {product.specs.map((spec) => (
                    <div
                      key={spec.label}
                      className="flex items-center justify-between gap-4 py-2.5"
                    >
                      <dt className="text-[#5A5A55]">{spec.label}</dt>
                      <dd className="text-right font-medium text-[#141413] tabular-nums">
                        {spec.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
