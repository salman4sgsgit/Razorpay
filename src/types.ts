export type TopNavSection = 'home' | 'payments' | 'banking' | 'more';

export type SidebarRoute =
  | 'home'
  | 'transactions'
  | 'settlements'
  | 'reports'
  | 'payment-links'
  | 'payment-pages'
  | 'razorpay-me'
  | 'pos'
  | 'invoices'
  | 'payment-button'
  | 'affordability'
  | 'qr-codes'
  | 'subscriptions'
  | 'smart-collect'
  | 'route'
  | 'optimizer'
  | 'account-settings';

export type MoreRoute = 'payroll' | 'magic-checkout' | 'rize' | 'developer-controls';

export type PaymentMethod = 'UPI' | 'Card' | 'Netbanking' | 'Wallet';
export type PaymentStatus = 'Captured' | 'Processed' | 'Authorized' | 'Pending' | 'Failed' | 'Refunded';

export interface UserProfile {
  email: string;
  name: string;
  initials: string;
  businessName: string;
  websiteUrl: string;
  category: string;
  loginMethod: 'password' | 'google' | 'otp';
}

export interface OnboardingState {
  websiteDetailsDone: boolean;
  gatewaySetupDone: boolean;
  kycSubmitted: boolean;
}

export interface SimulatedTransaction {
  id: string;
  orderId: string;
  customerName: string;
  customerEmail: string;
  method: PaymentMethod;
  methodDetail: string;
  amount: number;
  fee: number;
  status: PaymentStatus;
  description: string;
  createdAt: string;
}

export interface SimulatedSettlement {
  id: string;
  utr: string;
  amount: number;
  fees: number;
  tax: number;
  netAmount: number;
  status: 'Processed' | 'Processing' | 'Initiated';
  createdAt: string;
  transactionCount: number;
}

export interface SimulatedPaymentLink {
  id: string;
  shortUrl: string;
  title: string;
  customerName: string;
  customerEmail: string;
  amount: number;
  status: 'Created' | 'Paid' | 'Expired';
  createdAt: string;
}

export interface SimulatedInvoice {
  id: string;
  invoiceNumber: string;
  customerName: string;
  amount: number;
  dueDate: string;
  status: 'Issued' | 'Paid' | 'Draft';
}

export interface SimulatedPayout {
  id: string;
  beneficiary: string;
  accountMask: string;
  mode: 'IMPS' | 'NEFT' | 'UPI';
  amount: number;
  status: 'Processed' | 'Queued';
  createdAt: string;
}

export interface DemoStore {
  transactions: SimulatedTransaction[];
  settlements: SimulatedSettlement[];
  paymentLinks: SimulatedPaymentLink[];
  invoices: SimulatedInvoice[];
  payouts: SimulatedPayout[];
  onboarding: OnboardingState;
  bankingBalance: number;
}

export interface LedgerPreset {
  id: string;
  label: string;
  amount: number;
  fee: number;
  description: string;
}

export interface PresetsCatalog {
  payments: LedgerPreset[];
  paymentLinks: LedgerPreset[];
  invoices: LedgerPreset[];
  payouts: LedgerPreset[];
}

export interface LedgerSummary {
  bankingBalance: number;
  capturedVolume: number;
  pendingVolume: number;
  settledTotal: number;
  totalOrders: number;
  activeLinksCount: number;
}

export interface LedgerPayload {
  store: DemoStore;
  summary: LedgerSummary;
  presets: PresetsCatalog;
}
