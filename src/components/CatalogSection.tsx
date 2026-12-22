import { Heart, Plus, Search, X } from 'lucide-react';
import { CATEGORIES } from '../data/products';
import type { Category, Product, SortOption } from '../types/store';
import { formatEur } from '../utils/format';
import { ProductImage } from './ProductImage';

interface CatalogSectionProps {
  products: Product[];
  selectedCategory: 'Tutti' | Category;
  onCategoryChange: (category: 'Tutti' | Category) => void;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  sortBy: SortOption;
  onSortChange: (value: SortOption) => void;
  wishlistIds: string[];
  onToggleWishlist: (productId: string) => void;
  onSelectProduct: (product: Product) => void;
  onQuickAdd: (product: Product) => void;
}

export function CatalogSection({
  products,
  selectedCategory,
  onCategoryChange,
  searchQuery,
  onSearchChange,
  sortBy,
  onSortChange,
  wishlistIds,
  onToggleWishlist,
  onSelectProduct,
  onQuickAdd,
}: CatalogSectionProps) {
  const hasActiveFilters = selectedCategory !== 'Tutti' || searchQuery.trim().length > 0;

  return (
    <section id="catalogo" className="scroll-mt-20 bg-[#F7F7F5] py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Heading row */}
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="font-display text-balance text-3xl font-bold tracking-tight text-[#141413] lg:text-4xl">
              Catalogo tecnico
            </h2>
            <p className="mt-2 text-base text-[#5A5A55]">
              Sei essenziali progettati per allenamento, strada e alta quota.
            </p>
          </div>
          <p className="text-sm text-[#5A5A55] tabular-nums">
            {products.length} {products.length === 1 ? 'articolo' : 'articoli'} mostrati
          </p>
        </div>

        {/* Filter, search & sort toolbar */}
        <div className="mt-8 flex flex-col gap-4 border-y border-[#E2E2DC] py-4 lg:flex-row lg:items-center lg:justify-between">
          {/* Interactive segmented category tabs */}
          <div
            role="tablist"
            aria-label="Filtra per categoria"
            className="flex flex-wrap items-center gap-1 rounded-md bg-[#ECECE8] p-1"
          >
            {CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => onCategoryChange(category)}
                  className={`shrink-0 cursor-pointer whitespace-nowrap rounded px-3.5 py-2 text-sm font-medium transition-colors duration-150 ${
                    isActive
                      ? 'bg-white text-[#141413] shadow-xs'
                      : 'text-[#5A5A55] hover:text-[#141413]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* Search & sort controls */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative flex-1 sm:w-64">
              <Search
                className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#5A5A55]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Cerca attrezzatura..."
                aria-label="Cerca nel catalogo"
                className="h-10 w-full rounded-md border border-[#E2E2DC] bg-white pr-9 pl-9 text-sm text-[#141413] placeholder:text-[#7A7A73] transition-colors focus:border-[#1D4ED8] focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  aria-label="Cancella ricerca"
                  className="absolute top-1/2 right-2.5 flex h-6 w-6 -translate-y-1/2 cursor-pointer items-center justify-center rounded text-[#5A5A55] hover:text-[#141413]"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
            </div>

            <select
              value={sortBy}
              onChange={(e) => onSortChange(e.target.value as SortOption)}
              aria-label="Ordina prodotti"
              className="h-10 cursor-pointer rounded-md border border-[#E2E2DC] bg-white px-3 text-sm font-medium text-[#141413] transition-colors focus:border-[#1D4ED8] focus:outline-none"
            >
              <option value="rilevanza">Ordina: rilevanza</option>
              <option value="prezzo-asc">Prezzo: crescente</option>
              <option value="prezzo-desc">Prezzo: decrescente</option>
            </select>
          </div>
        </div>

        {/* Product Grid or Empty State */}
        {products.length === 0 ? (
          <div className="mt-12 rounded-lg border border-[#E2E2DC] bg-white px-6 py-16 text-center">
            <p className="font-display text-xl font-bold text-[#141413]">
              Nessun articolo trovato
            </p>
            <p className="mt-2 text-sm text-[#5A5A55]">
              Prova a cambiare parola chiave o a selezionare una categoria diversa.
            </p>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={() => {
                  onCategoryChange('Tutti');
                  onSearchChange('');
                }}
                className="mt-6 inline-flex h-10 cursor-pointer items-center rounded-md bg-[#141413] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#1D4ED8]"
              >
                Reimposta filtri
              </button>
            )}
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => {
              const isSaved = wishlistIds.includes(product.id);
              return (
                <article
                  key={product.id}
                  className="group flex flex-col transition-transform duration-200 ease-out hover:-translate-y-0.5"
                >
                  {/* Uniform 4:3 Studio Product Image */}
                  <div className="relative overflow-hidden rounded-lg bg-[#ECECE8]">
                    <button
                      type="button"
                      onClick={() => onSelectProduct(product)}
                      className="block w-full cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px]"
                    >
                      <div className="aspect-[4/3] w-full overflow-hidden">
                        <ProductImage
                          src={product.image}
                          alt={product.imageAlt}
                          title={product.name}
                          className="h-full w-full transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                        />
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => onToggleWishlist(product.id)}
                      aria-label={
                        isSaved
                          ? `Rimuovi ${product.name} dai preferiti`
                          : `Aggiungi ${product.name} ai preferiti`
                      }
                      aria-pressed={isSaved}
                      className={`absolute top-3 right-3 flex h-10 w-10 cursor-pointer items-center justify-center rounded-md border transition-colors ${
                        isSaved
                          ? 'border-[#141413] bg-[#141413] text-white'
                          : 'border-[#E2E2DC] bg-white/90 text-[#141413] hover:bg-white'
                      }`}
                    >
                      <Heart
                        className={`h-4 w-4 ${isSaved ? 'fill-current' : ''}`}
                        aria-hidden="true"
                      />
                    </button>
                  </div>

                  {/* Clean unboxed metadata & aligned price/action footer */}
                  <div className="mt-4 flex flex-1 flex-col">
                    <div className="flex items-center gap-2 text-xs text-[#5A5A55]">
                      <span>{product.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{product.availability}</span>
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectProduct(product)}
                      className="mt-1.5 cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-2"
                    >
                      <h3 className="font-display text-lg font-bold tracking-tight text-[#141413] transition-colors group-hover:text-[#1D4ED8]">
                        {product.name}
                      </h3>
                    </button>

                    <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-[#5A5A55]">
                      {product.shortDescription}
                    </p>

                    <div className="mt-auto pt-5">
                      <div className="flex items-center justify-between gap-4 border-t border-[#E2E2DC] pt-4">
                        <span className="text-base font-semibold text-[#141413] tabular-nums">
                          {formatEur(product.price)}
                        </span>
                        <button
                          type="button"
                          onClick={() => onQuickAdd(product)}
                          className="inline-flex h-10 shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-md border border-[#141413] bg-transparent px-4 text-sm font-semibold text-[#141413] transition-colors duration-150 hover:border-[#1D4ED8] hover:bg-[#1D4ED8] hover:text-white"
                        >
                          <Plus className="h-4 w-4 stroke-[2]" aria-hidden="true" />
                          <span>Aggiungi</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
