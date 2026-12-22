import type { PaymentMethod, ShippingMethod } from '../types/store';

export const FREE_SHIPPING_THRESHOLD = 120;
export const STANDARD_SHIPPING_COST = 7.9;
export const EXPRESS_SHIPPING_COST = 12.9;
export const COD_FEE = 4.0;
export const PROMO_CODES: Record<string, { label: string; rate: number }> = {
  VETTA10: { label: 'Sconto 10% benvenuto', rate: 0.1 },
  SPORT15: { label: 'Sconto 15% stagione', rate: 0.15 },
};

const eurFormatter = new Intl.NumberFormat('it-IT', {
  style: 'currency',
  currency: 'EUR',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

export function formatEur(amount: number): string {
  return eurFormatter.format(amount);
}

export function formatDateIt(isoDate: string): string {
  return new Intl.DateTimeFormat('it-IT', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(isoDate));
}

export function computeShippingCost(
  subtotalAfterDiscount: number,
  method: ShippingMethod,
): number {
  if (method === 'espressa') {
    return EXPRESS_SHIPPING_COST;
  }
  return subtotalAfterDiscount >= FREE_SHIPPING_THRESHOLD || subtotalAfterDiscount === 0
    ? 0
    : STANDARD_SHIPPING_COST;
}

export function computeCodFee(method: PaymentMethod): number {
  return method === 'contrassegno' ? COD_FEE : 0;
}

export function generateOrderId(): string {
  const num = Math.floor(1000 + Math.random() * 9000);
  return `VS-${num}`;
}

export function formatCardNumber(raw: string): string {
  const digits = raw.replace(/\D/g, '').slice(0, 16);
  return digits.replace(/(\d{4})(?=\d)/g, '$1 ');
}

export function formatCardExpiry(raw: string): string {
  const digits = raw.replace(/\D/g, '').slice(0, 4);
  if (digits.length <= 2) {
    return digits;
  }
  return `${digits.slice(0, 2)}/${digits.slice(2)}`;
}

export function paymentMethodLabel(method: PaymentMethod): string {
  if (method === 'carta') return 'Carta di credito / debito';
  if (method === 'paypal') return 'PayPal';
  return 'Contrassegno alla consegna';
}

export function shippingMethodLabel(method: ShippingMethod): string {
  return method === 'espressa'
    ? 'Spedizione espressa (24/48 h)'
    : 'Spedizione standard (3–4 giorni)';
}
