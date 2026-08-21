export type Role =
  | 'AGRICULTEUR'
  | 'GROSSISTE'
  | 'RESTAURANT'
  | 'SUPERMARCHE'
  | 'TRANSPORTEUR'
  | 'ADMIN';

export type OrderStatus =
  | 'EN_ATTENTE'
  | 'CONFIRMEE'
  | 'PAYEE'
  | 'EXPEDIEE'
  | 'LIVREE'
  | 'ANNULEE';

export type PaymentMethod = 'MOBILE_MONEY' | 'A_LA_LIVRAISON';
export type PaymentStatus = 'INITIE' | 'REUSSI' | 'ECHOUE' | 'REMBOURSE';

export interface User {
  id: string;
  email: string;
  role: Role;
  verified: boolean;
  createdAt: string;
}

export interface AuthResponse {
  token: string;
  tokenType: string;
  expiresInMs: number;
  user: User;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  unit: string;
  basePrice: number;
}

export interface Offer {
  id: string;
  sellerId: string;
  sellerVerified: boolean;
  product: Product;
  quantity: number;
  price: number;
  available: boolean;
  location: string;
  createdAt: string;
}

export interface OrderLine {
  id: string;
  offerId: string;
  quantity: number;
  unitPrice: number;
  lineTotal: number;
}

export interface Order {
  id: string;
  buyerId: string;
  status: OrderStatus;
  total: number;
  createdAt: string;
  lines: OrderLine[];
}

export interface Payment {
  id: string;
  orderId: string;
  method: PaymentMethod;
  status: PaymentStatus;
  amount: number;
  reference: string;
  createdAt: string;
}

export interface Review {
  id: string;
  orderId: string;
  authorId: string;
  rating: number;
  comment: string | null;
  createdAt: string;
}

export interface ApiError {
  code: string;
  message: string;
  details: Record<string, unknown>;
  timestamp: string;
}

// Cart types (offline-first)
export interface CartItem {
  offerId: string;
  offer: Offer;
  quantity: number;
}

export interface OfflineAction {
  id: string;
  type: 'CREATE_ORDER' | 'CREATE_PAYMENT' | 'CREATE_REVIEW';
  payload: unknown;
  createdAt: number;
  retries: number;
}
