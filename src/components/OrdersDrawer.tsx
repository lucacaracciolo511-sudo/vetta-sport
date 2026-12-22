import { useEffect } from 'react';
import { Package, X } from 'lucide-react';
import type { Order } from '../types/store';
import {
  formatDateIt,
  formatEur,
  paymentMethodLabel,
  shippingMethodLabel,
} from '../utils/format';

interface OrdersDrawerProps {
  isOpen: boolean;
  orders: Order[];
  onClose: () => void;
}

export function OrdersDrawer({ isOpen, orders, onClose }: OrdersDrawerProps) {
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
      aria-labelledby="orders-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="flex h-full w-full max-w-md flex-col bg-[#F7F7F5] shadow-2xl">
        <div className="flex h-16 shrink-0 items-center justify-between border-b border-[#E2E2DC] px-6">
          <h2 id="orders-title" className="font-display text-lg font-bold text-[#141413]">
            Storico ordini
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Chiudi storico ordini"
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-md text-[#141413] transition-colors hover:bg-[#ECECE8]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {orders.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-12 text-center">
              <Package
                className="h-10 w-10 stroke-[1.5] text-[#5A5A55]"
                aria-hidden="true"
              />
              <p className="font-display mt-4 text-lg font-bold text-[#141413]">
                Nessun ordine effettuato
              </p>
              <p className="mt-2 max-w-xs text-sm text-[#5A5A55]">
                Gli ordini completati nel checkout compariranno qui con ricevuta e dettagli.
              </p>
            </div>
          ) : (
            <ul className="space-y-4">
              {orders.map((order) => (
                <li
                  key={order.id}
                  className="rounded-lg border border-[#E2E2DC] bg-white p-5"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-display text-base font-bold text-[#141413]">
                        Ordine #{order.id}
                      </p>
                      <p className="mt-0.5 text-xs text-[#5A5A55]">
                        {formatDateIt(order.createdAt)}
                      </p>
                    </div>
                    <span className="text-sm font-semibold text-[#141413] tabular-nums">
                      {formatEur(order.total)}
                    </span>
                  </div>

                  <p className="mt-2 text-xs font-medium text-[#1D4ED8]">{order.status}</p>

                  <ul className="mt-3 divide-y divide-[#E2E2DC] border-t border-[#E2E2DC] text-xs">
                    {order.items.map((item) => (
                      <li
                        key={`${item.productId}-${item.variant}`}
                        className="flex items-center justify-between gap-2 py-2"
                      >
                        <span className="text-[#141413]">
                          {item.name} ({item.variant}) × {item.quantity}
                        </span>
                        <span className="shrink-0 text-[#5A5A55] tabular-nums">
                          {formatEur(item.unitPrice * item.quantity)}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <p className="mt-3 border-t border-[#E2E2DC] pt-3 text-xs text-[#5A5A55]">
                    {shippingMethodLabel(order.shippingMethod)}{' '}
                    <span aria-hidden="true">·</span>{' '}
                    {paymentMethodLabel(order.paymentMethod)}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
