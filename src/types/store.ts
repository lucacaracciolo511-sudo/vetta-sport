export type Category = 'Corsa' | 'Ciclismo' | 'Allenamento' | 'Outdoor';

export type SortOption = 'rilevanza' | 'prezzo-asc' | 'prezzo-desc';

export type PaymentMethod = 'carta' | 'paypal' | 'contrassegno';

export type ShippingMethod = 'standard' | 'espressa';

export interface ProductSpec {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  sku: string;
  name: string;
  category: Category;
  price: number;
  image: string;
  imageAlt: string;
  shortDescription: string;
  description: string;
  availability: 'Disponibile' | 'Ultime disponibilità';
  variantLabel: string;
  variants: string[];
  specs: ProductSpec[];
  note?: string;
}

export interface CartItem {
  productId: string;
  variant: string;
  quantity: number;
}

export interface OrderCustomer {
  fullName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  postalCode: string;
}

export interface OrderLineItem {
  productId: string;
  name: string;
  image: string;
  variant: string;
  unitPrice: number;
  quantity: number;
}

export interface Order {
  id: string;
  createdAt: string;
  status: 'Confermato · In preparazione';
  customer: OrderCustomer;
  items: OrderLineItem[];
  shippingMethod: ShippingMethod;
  paymentMethod: PaymentMethod;
  promoCode: string | null;
  subtotal: number;
  discount: number;
  shippingCost: number;
  codFee: number;
  total: number;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  location: string;
  productUsed: string;
}
