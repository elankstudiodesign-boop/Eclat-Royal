
export interface NodeData {
  id: string;
  name: string;
  layer: "Top" | "Mid" | "Base";
  season: "SP" | "SU" | "AU" | "WI";
  long: number;
  sill: number;
}

export interface Recipe {
  id: number;
  ids: string[];
  rawSelected: NodeData[];
  primarySeason: string;
  customName?: string; // New: Custom user name for recipe
}

export interface Ingredient {
  name: string;
  pct: string;
  gram: string;
  isAlcohol?: boolean;
}

export interface PerformanceMetrics {
  longevity: string;
  distance: string;
}

export type Season = "SP" | "SU" | "AU" | "WI";
export type SkinType = "DRY" | "OIL" | "COM";

// E-commerce Types
export interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  img: string;
  sub: string;
  size?: string;
  selectedOils?: string[]; // IDs of selected perfume oils for subscription kits
  renewalForCode?: string; // The specific account code this item is renewing
  compareAtPrice?: number; // New: Original price for discount display
  engravingText?: string; // New: Text content for laser engraving service
}

export type PaymentMethod = 'DEPOSIT_50' | 'FULL_100';
export type OrderStatus = 'PENDING_VERIFICATION' | 'CONFIRMED' | 'SHIPPING' | 'DELIVERED' | 'CANCELLED';

export interface Order {
  id: string;
  customer: {
    name: string;
    phone: string;
    address: string;
    city: string; // To calculate shipping
  };
  items: CartItem[];
  subtotal: number;
  shippingFee: number;
  totalAmount: number;
  paidAmount: number; // Amount user chose to pay (50% or 100%)
  remainingAmount: number;
  paymentMethod: PaymentMethod;
  status: OrderStatus;
  createdAt: string;
  paymentProof?: string; // Base64 string of the uploaded image
}

// USER PROFILING TYPES
export interface QuizAnswer {
  questionId: string;
  questionText: string;
  answerText: string;
  value: string;
}

export interface UserProfile {
  accessCode: string;
  name: string;
  auraName: string;
  auraDescription: string;
  answers: QuizAnswer[];
  loginCount: number;
  occasions: string[]; // History of occasions (e.g., "Date Night", "Meeting")
  lastLogin: string;
}

// ACCESS & LICENSE TYPES
export type AccessType = 'STANDARD' | 'KPOP';
export type DurationType = '1W' | '1M' | '1Y';

export interface LicenseKey {
  code: string;
  type: AccessType;
  duration: DurationType;
  clientName: string;
  createdAt: string;
  expiresAt: string;
  status: 'ACTIVE' | 'EXPIRED' | 'REVOKED';
}
