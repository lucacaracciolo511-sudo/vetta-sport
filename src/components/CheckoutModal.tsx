import { type FormEvent, useEffect, useState } from 'react';
import {
  Banknote,
  CheckCircle2,
  CreditCard,
  Lock,
  Wallet,
  X,
} from 'lucide-react';
import type {
  CartItem,
  Order,
  PaymentMethod,
  Product,
  ShippingMethod,
} from '../types/store';
import {
  computeCodFee,
  computeShippingCost,
  EXPRESS_SHIPPING_COST,
  formatCardExpiry,
  formatCardNumber,
  formatDateIt,
  formatEur,
  FREE_SHIPPING_THRESHOLD,
  generateOrderId,
  paymentMethodLabel,
  PROMO_CODES,
  shippingMethodLabel,
  STANDARD_SHIPPING_COST,
} from '../utils/format';

interface CheckoutModalProps {
  isOpen: boolean;
  items: CartItem[];
  products: Product[];
  onClose: () => void;
  onCompleteOrder: (order: Order) => void;
}

export function CheckoutModal({
  isOpen,
  items,
  products,
  onClose,
  onCompleteOrder,
}: CheckoutModalProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [shippingMethod, setShippingMethod] = useState<ShippingMethod>('standard');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('carta');
  const [cardHolder, setCardHolder] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  const [promoInput, setPromoInput] = useState('');
  const [appliedPromo, setAppliedPromo] = useState<string | null>(null);
  const [promoMessage, setPromoMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [confirmedOrder, setConfirmedOrder] = useState<Order | null>(null);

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

  useEffect(() => {
    if (isOpen) {
      setErrorMessage(null);
      setConfirmedOrder(null);
      setIsSubmitting(false);
    }
  }, [isOpen]);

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
  const promoRate = appliedPromo ? PROMO_CODES[appliedPromo].rate : 0;
  const discount = subtotal * promoRate;
  const subtotalAfterDiscount = Math.max(0, subtotal - discount);
  const shippingCost = computeShippingCost(subtotalAfterDiscount, shippingMethod);
  const codFee = computeCodFee(paymentMethod);
  const total = subtotalAfterDiscount + shippingCost + codFee;

  const handleApplyPromo = () => {
    const normalized = promoInput.trim().toUpperCase();
    if (!normalized) {
      setPromoMessage('Inserisci un codice promozionale.');
      return;
    }
    if (PROMO_CODES[normalized]) {
      setAppliedPromo(normalized);
      setPromoMessage(`Applicato: ${PROMO_CODES[normalized].label}.`);
    } else {
      setAppliedPromo(null);
      setPromoMessage('Codice non valido. Prova VETTA10 per il 10% di sconto.');
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!fullName.trim() || !email.trim() || !phone.trim() || !address.trim() || !city.trim() || !postalCode.trim()) {
      setErrorMessage('Compila tutti i campi obbligatori per la spedizione.');
      return;
    }
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) {
      setErrorMessage('Inserisci un indirizzo email valido.');
      return;
    }
    if (!/^\d{5}$/.test(postalCode.trim())) {
      setErrorMessage('Il CAP deve essere composto da 5 cifre.');
      return;
    }
    if (paymentMethod === 'carta') {
      const digits = cardNumber.replace(/\D/g, '');
      if (!cardHolder.trim() || digits.length < 13 || cardExpiry.length < 5 || cardCvv.length < 3) {
        setErrorMessage('Completa i dati della carta (simulati) per proseguire.');
        return;
      }
    }

    setIsSubmitting(true);
    window.setTimeout(() => {
      const order: Order = {
        id: generateOrderId(),
        createdAt: new Date().toISOString(),
        status: 'Confermato · In preparazione',
        customer: {
          fullName: fullName.trim(),
          email: email.trim(),
          phone: phone.trim(),
          address: address.trim(),
          city: city.trim(),
          postalCode: postalCode.trim(),
        },
        items: detailedItems.map(({ product, variant, quantity }) => ({
          productId: product.id,
          name: product.name,
          image: product.image,
          variant,
          unitPrice: product.price,
          quantity,
        })),
        shippingMethod,
        paymentMethod,
        promoCode: appliedPromo,
        subtotal,
        discount,
        shippingCost,
        codFee,
        total,
      };
      setIsSubmitting(false);
      setConfirmedOrder(order);
      onCompleteOrder(order);
    }, 550);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-[2px] sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="checkout-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-lg bg-[#F7F7F5] shadow-2xl">
        {/* Header */}
        <div className="flex h-16 shrink-0 items-center justify-between border-b border-[#E2E2DC] bg-white px-6">
          <div className="flex items-center gap-2.5">
            <Lock className="h-4 w-4 text-[#1D4ED8]" aria-hidden="true" />
            <h2 id="checkout-title" className="font-display text-lg font-bold text-[#141413]">
              {confirmedOrder ? 'Ordine confermato' : 'Checkout e pagamento'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Chiudi checkout"
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-md text-[#141413] transition-colors hover:bg-[#ECECE8]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Body */}
        <div className="overflow-y-auto p-6 lg:p-8">
          {confirmedOrder ? (
            <div className="mx-auto max-w-2xl rounded-lg border border-[#E2E2DC] bg-white p-6 sm:p-8">
              <div className="flex items-start gap-4">
                <CheckCircle2
                  className="mt-0.5 h-8 w-8 shrink-0 text-[#1D4ED8]"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-medium text-[#5A5A55]">
                    Ricevuta d’ordine <span aria-hidden="true">·</span>{' '}
                    {formatDateIt(confirmedOrder.createdAt)}
                  </p>
                  <h3 className="font-display mt-1 text-2xl font-bold text-[#141413]">
                    Ordine #{confirmedOrder.id} confermato
                  </h3>
                  <p className="mt-2 text-sm text-[#5A5A55]">
                    Grazie, {confirmedOrder.customer.fullName}. Il riepilogo è stato salvato
                    nella sezione Ordini. Nessun importo reale è stato addebitato.
                  </p>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-4 border-y border-[#E2E2DC] py-5 text-sm sm:grid-cols-2">
                <div>
                  <p className="font-semibold text-[#141413]">Indirizzo di consegna</p>
                  <p className="mt-1 text-[#5A5A55]">{confirmedOrder.customer.address}</p>
                  <p className="text-[#5A5A55]">
                    {confirmedOrder.customer.postalCode} {confirmedOrder.customer.city}
                  </p>
                  <p className="text-[#5A5A55]">{confirmedOrder.customer.phone}</p>
                </div>
                <div>
                  <p className="font-semibold text-[#141413]">Spedizione e pagamento</p>
                  <p className="mt-1 text-[#5A5A55]">
                    {shippingMethodLabel(confirmedOrder.shippingMethod)}
                  </p>
                  <p className="text-[#5A5A55]">
                    {paymentMethodLabel(confirmedOrder.paymentMethod)}
                  </p>
                  <p className="mt-1 font-medium text-[#1D4ED8]">{confirmedOrder.status}</p>
                </div>
              </div>

              <ul className="mt-5 divide-y divide-[#E2E2DC] text-sm">
                {confirmedOrder.items.map((item) => (
                  <li
                    key={`${item.productId}-${item.variant}`}
                    className="flex items-center justify-between gap-4 py-3"
                  >
                    <div>
                      <p className="font-medium text-[#141413]">
                        {item.name} × {item.quantity}
                      </p>
                      <p className="text-xs text-[#5A5A55]">Variante: {item.variant}</p>
                    </div>
                    <span className="font-semibold text-[#141413] tabular-nums">
                      {formatEur(item.unitPrice * item.quantity)}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-4 border-t border-[#E2E2DC] pt-4">
                <div className="flex items-center justify-between text-base font-bold text-[#141413]">
                  <span>Totale ordine</span>
                  <span className="tabular-nums">{formatEur(confirmedOrder.total)}</span>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="mt-7 inline-flex h-12 w-full cursor-pointer items-center justify-center rounded-md bg-[#141413] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#1D4ED8]"
              >
                Torna al negozio
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              {/* Left form fields */}
              <div className="space-y-8 lg:col-span-7">
                <div className="rounded-md border border-[#E2E2DC] bg-[#ECECE8]/70 px-4 py-3 text-xs leading-relaxed text-[#5A5A55]">
                  Checkout dimostrativo: i dati inseriti restano nel tuo browser e nessun
                  pagamento reale viene eseguito. Usa il codice <strong className="text-[#141413]">VETTA10</strong> per
                  provare uno sconto del 10%.
                </div>

                {/* Dati cliente e consegna */}
                <fieldset>
                  <legend className="font-display text-lg font-bold text-[#141413]">
                    1. Dati di spedizione
                  </legend>
                  <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="sm:col-span-2">
                      <label htmlFor="chk-name" className="block text-xs font-medium text-[#141413]">
                        Nome e cognome
                      </label>
                      <input
                        id="chk-name"
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Es. Marco Bianchi"
                        className="mt-1.5 h-11 w-full rounded-md border border-[#E2E2DC] bg-white px-3.5 text-sm text-[#141413] focus:border-[#1D4ED8] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="chk-email" className="block text-xs font-medium text-[#141413]">
                        Email
                      </label>
                      <input
                        id="chk-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="marco@esempio.it"
                        className="mt-1.5 h-11 w-full rounded-md border border-[#E2E2DC] bg-white px-3.5 text-sm text-[#141413] focus:border-[#1D4ED8] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="chk-phone" className="block text-xs font-medium text-[#141413]">
                        Telefono
                      </label>
                      <input
                        id="chk-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+39 333 1234567"
                        className="mt-1.5 h-11 w-full rounded-md border border-[#E2E2DC] bg-white px-3.5 text-sm text-[#141413] focus:border-[#1D4ED8] focus:outline-none"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label htmlFor="chk-address" className="block text-xs font-medium text-[#141413]">
                        Indirizzo e numero civico
                      </label>
                      <input
                        id="chk-address"
                        type="text"
                        required
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        placeholder="Via Torino 18"
                        className="mt-1.5 h-11 w-full rounded-md border border-[#E2E2DC] bg-white px-3.5 text-sm text-[#141413] focus:border-[#1D4ED8] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="chk-city" className="block text-xs font-medium text-[#141413]">
                        Città
                      </label>
                      <input
                        id="chk-city"
                        type="text"
                        required
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        placeholder="Milano"
                        className="mt-1.5 h-11 w-full rounded-md border border-[#E2E2DC] bg-white px-3.5 text-sm text-[#141413] focus:border-[#1D4ED8] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="chk-cap" className="block text-xs font-medium text-[#141413]">
                        CAP
                      </label>
                      <input
                        id="chk-cap"
                        type="text"
                        inputMode="numeric"
                        maxLength={5}
                        required
                        value={postalCode}
                        onChange={(e) => setPostalCode(e.target.value.replace(/\D/g, '').slice(0, 5))}
                        placeholder="20123"
                        className="mt-1.5 h-11 w-full rounded-md border border-[#E2E2DC] bg-white px-3.5 text-sm text-[#141413] tabular-nums focus:border-[#1D4ED8] focus:outline-none"
                      />
                    </div>
                  </div>
                </fieldset>

                {/* Metodo di spedizione */}
                <fieldset>
                  <legend className="font-display text-lg font-bold text-[#141413]">
                    2. Modalità di spedizione
                  </legend>
                  <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <button
                      type="button"
                      onClick={() => setShippingMethod('standard')}
                      aria-pressed={shippingMethod === 'standard'}
                      className={`flex cursor-pointer items-center justify-between rounded-md border p-4 text-left transition-colors ${
                        shippingMethod === 'standard'
                          ? 'border-[#1D4ED8] bg-white'
                          : 'border-[#E2E2DC] bg-white/60 hover:border-[#141413]'
                      }`}
                    >
                      <div>
                        <p className="text-sm font-semibold text-[#141413]">Standard</p>
                        <p className="text-xs text-[#5A5A55]">3–4 giorni lavorativi</p>
                      </div>
                      <span className="text-sm font-semibold text-[#141413] tabular-nums">
                        {subtotalAfterDiscount >= FREE_SHIPPING_THRESHOLD
                          ? 'Gratuita'
                          : formatEur(STANDARD_SHIPPING_COST)}
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setShippingMethod('espressa')}
                      aria-pressed={shippingMethod === 'espressa'}
                      className={`flex cursor-pointer items-center justify-between rounded-md border p-4 text-left transition-colors ${
                        shippingMethod === 'espressa'
                          ? 'border-[#1D4ED8] bg-white'
                          : 'border-[#E2E2DC] bg-white/60 hover:border-[#141413]'
                      }`}
                    >
                      <div>
                        <p className="text-sm font-semibold text-[#141413]">Espressa</p>
                        <p className="text-xs text-[#5A5A55]">Consegna in 24/48 ore</p>
                      </div>
                      <span className="text-sm font-semibold text-[#141413] tabular-nums">
                        {formatEur(EXPRESS_SHIPPING_COST)}
                      </span>
                    </button>
                  </div>
                </fieldset>

                {/* Metodo di pagamento */}
                <fieldset>
                  <legend className="font-display text-lg font-bold text-[#141413]">
                    3. Metodo di pagamento
                  </legend>
                  <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
                    <button
                      type="button"
                      onClick={() => setPaymentMethod('carta')}
                      aria-pressed={paymentMethod === 'carta'}
                      className={`flex cursor-pointer items-center gap-2.5 rounded-md border p-3.5 text-left text-sm font-medium transition-colors ${
                        paymentMethod === 'carta'
                          ? 'border-[#1D4ED8] bg-white text-[#141413]'
                          : 'border-[#E2E2DC] bg-white/60 text-[#5A5A55] hover:border-[#141413] hover:text-[#141413]'
                      }`}
                    >
                      <CreditCard className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span className="truncate">Carta</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setPaymentMethod('paypal')}
                      aria-pressed={paymentMethod === 'paypal'}
                      className={`flex cursor-pointer items-center gap-2.5 rounded-md border p-3.5 text-left text-sm font-medium transition-colors ${
                        paymentMethod === 'paypal'
                          ? 'border-[#1D4ED8] bg-white text-[#141413]'
                          : 'border-[#E2E2DC] bg-white/60 text-[#5A5A55] hover:border-[#141413] hover:text-[#141413]'
                      }`}
                    >
                      <Wallet className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span className="truncate">PayPal</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setPaymentMethod('contrassegno')}
                      aria-pressed={paymentMethod === 'contrassegno'}
                      className={`flex cursor-pointer items-center gap-2.5 rounded-md border p-3.5 text-left text-sm font-medium transition-colors ${
                        paymentMethod === 'contrassegno'
                          ? 'border-[#1D4ED8] bg-white text-[#141413]'
                          : 'border-[#E2E2DC] bg-white/60 text-[#5A5A55] hover:border-[#141413] hover:text-[#141413]'
                      }`}
                    >
                      <Banknote className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span className="truncate">Contrassegno</span>
                    </button>
                  </div>

                  {paymentMethod === 'carta' && (
                    <div className="mt-4 grid grid-cols-1 gap-4 rounded-md border border-[#E2E2DC] bg-white p-4 sm:grid-cols-2">
                      <div className="sm:col-span-2">
                        <label htmlFor="chk-holder" className="block text-xs font-medium text-[#141413]">
                          Intestatario carta
                        </label>
                        <input
                          id="chk-holder"
                          type="text"
                          value={cardHolder}
                          onChange={(e) => setCardHolder(e.target.value)}
                          placeholder="MARCO BIANCHI"
                          className="mt-1.5 h-11 w-full rounded-md border border-[#E2E2DC] bg-[#F7F7F5] px-3.5 text-sm text-[#141413] focus:border-[#1D4ED8] focus:outline-none"
                        />
                      </div>
                      <div className="sm:col-span-2">
                        <label htmlFor="chk-card" className="block text-xs font-medium text-[#141413]">
                          Numero carta (simulato)
                        </label>
                        <input
                          id="chk-card"
                          type="text"
                          inputMode="numeric"
                          value={cardNumber}
                          onChange={(e) => setCardNumber(formatCardNumber(e.target.value))}
                          placeholder="4000 0000 0000 0000"
                          className="mt-1.5 h-11 w-full rounded-md border border-[#E2E2DC] bg-[#F7F7F5] px-3.5 text-sm text-[#141413] tabular-nums focus:border-[#1D4ED8] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label htmlFor="chk-exp" className="block text-xs font-medium text-[#141413]">
                          Scadenza (MM/AA)
                        </label>
                        <input
                          id="chk-exp"
                          type="text"
                          inputMode="numeric"
                          value={cardExpiry}
                          onChange={(e) => setCardExpiry(formatCardExpiry(e.target.value))}
                          placeholder="09/28"
                          className="mt-1.5 h-11 w-full rounded-md border border-[#E2E2DC] bg-[#F7F7F5] px-3.5 text-sm text-[#141413] tabular-nums focus:border-[#1D4ED8] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label htmlFor="chk-cvv" className="block text-xs font-medium text-[#141413]">
                          Codice sicurezza (CVV)
                        </label>
                        <input
                          id="chk-cvv"
                          type="text"
                          inputMode="numeric"
                          maxLength={4}
                          value={cardCvv}
                          onChange={(e) => setCardCvv(e.target.value.replace(/\D/g, '').slice(0, 4))}
                          placeholder="123"
                          className="mt-1.5 h-11 w-full rounded-md border border-[#E2E2DC] bg-[#F7F7F5] px-3.5 text-sm text-[#141413] tabular-nums focus:border-[#1D4ED8] focus:outline-none"
                        />
                      </div>
                    </div>
                  )}

                  {paymentMethod === 'paypal' && (
                    <div className="mt-4 rounded-md border border-[#E2E2DC] bg-white p-4 text-sm text-[#5A5A55]">
                      Confermando l’ordine simulerai il pagamento rapido tramite PayPal
                      associato alla tua email di spedizione.
                    </div>
                  )}

                  {paymentMethod === 'contrassegno' && (
                    <div className="mt-4 rounded-md border border-[#E2E2DC] bg-white p-4 text-sm text-[#5A5A55]">
                      Pagherai in contanti o con POS direttamente al corriere alla consegna.
                      Supplemento fisso di <strong className="text-[#141413]">4,00 €</strong> già
                      calcolato nel totale.
                    </div>
                  )}
                </fieldset>

                {errorMessage && (
                  <p
                    role="alert"
                    className="rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-800"
                  >
                    {errorMessage}
                  </p>
                )}
              </div>

              {/* Right order summary */}
              <div className="lg:col-span-5">
                <div className="rounded-lg border border-[#E2E2DC] bg-white p-6 lg:sticky lg:top-0">
                  <h3 className="font-display text-lg font-bold text-[#141413]">
                    Riepilogo ordine
                  </h3>

                  <ul className="mt-4 divide-y divide-[#E2E2DC] text-sm">
                    {detailedItems.map(({ product, variant, quantity }) => (
                      <li
                        key={`${product.id}-${variant}`}
                        className="flex items-start justify-between gap-3 py-3"
                      >
                        <div>
                          <p className="font-medium text-[#141413]">{product.name}</p>
                          <p className="text-xs text-[#5A5A55]">
                            {variant} <span aria-hidden="true">·</span> Qtà {quantity}
                          </p>
                        </div>
                        <span className="shrink-0 font-medium text-[#141413] tabular-nums">
                          {formatEur(product.price * quantity)}
                        </span>
                      </li>
                    ))}
                  </ul>

                  {/* Promo code */}
                  <div className="mt-4 border-t border-[#E2E2DC] pt-4">
                    <label
                      htmlFor="chk-promo"
                      className="block text-xs font-medium text-[#5A5A55]"
                    >
                      Codice promozionale
                    </label>
                    <div className="mt-1.5 flex gap-2">
                      <input
                        id="chk-promo"
                        type="text"
                        value={promoInput}
                        onChange={(e) => setPromoInput(e.target.value)}
                        placeholder="VETTA10"
                        className="h-10 flex-1 rounded-md border border-[#E2E2DC] bg-[#F7F7F5] px-3 text-sm uppercase text-[#141413] focus:border-[#1D4ED8] focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={handleApplyPromo}
                        className="h-10 shrink-0 cursor-pointer rounded-md border border-[#141413] px-4 text-sm font-semibold text-[#141413] transition-colors hover:bg-[#141413] hover:text-white"
                      >
                        Applica
                      </button>
                    </div>
                    {promoMessage && (
                      <p className="mt-2 text-xs text-[#5A5A55]">{promoMessage}</p>
                    )}
                  </div>

                  {/* Price breakdown */}
                  <dl className="mt-5 space-y-2 border-t border-[#E2E2DC] pt-4 text-sm">
                    <div className="flex items-center justify-between text-[#5A5A55]">
                      <dt>Subtotale</dt>
                      <dd className="tabular-nums text-[#141413]">{formatEur(subtotal)}</dd>
                    </div>
                    {discount > 0 && (
                      <div className="flex items-center justify-between text-[#1D4ED8]">
                        <dt>Sconto ({appliedPromo})</dt>
                        <dd className="tabular-nums">− {formatEur(discount)}</dd>
                      </div>
                    )}
                    <div className="flex items-center justify-between text-[#5A5A55]">
                      <dt>Spedizione</dt>
                      <dd className="tabular-nums text-[#141413]">
                        {shippingCost === 0 ? 'Gratuita' : formatEur(shippingCost)}
                      </dd>
                    </div>
                    {codFee > 0 && (
                      <div className="flex items-center justify-between text-[#5A5A55]">
                        <dt>Supplemento contrassegno</dt>
                        <dd className="tabular-nums text-[#141413]">{formatEur(codFee)}</dd>
                      </div>
                    )}
                    <div className="flex items-center justify-between border-t border-[#E2E2DC] pt-3 text-base font-bold text-[#141413]">
                      <dt>Totale da pagare</dt>
                      <dd className="tabular-nums">{formatEur(total)}</dd>
                    </div>
                  </dl>

                  <button
                    type="submit"
                    disabled={isSubmitting || detailedItems.length === 0}
                    className="mt-6 inline-flex h-12 w-full cursor-pointer items-center justify-center rounded-md bg-[#1D4ED8] px-6 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#1E40AF] disabled:cursor-not-allowed disabled:opacity-60 tabular-nums"
                  >
                    {isSubmitting
                      ? 'Elaborazione ordine...'
                      : `Conferma e paga ${formatEur(total)}`}
                  </button>
                </div>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
