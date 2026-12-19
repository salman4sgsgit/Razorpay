/**
 * BACKEND-ONLY LEDGER & AMOUNTS CONFIGURATION
 * ---------------------------------------------------------------------------
 * Edit ANY balance, transaction amount, settlement amount, payment link,
 * invoice, payout, or simulation preset amount directly in this file.
 *
 * The frontend cannot edit or override any balance or monetary amount — it
 * only reads values computed and served by `server.ts` (`/api/*`).
 *
 * After editing values here, restart the server (or click Reset Demo Data)
 * to see your updated balances reflected across the entire dashboard.
 */

export interface BackendPreset {
  id: string;
  label: string;
  amount: number; // INR
  fee: number; // INR
  description: string;
}

export interface BackendOnboardingState {
  websiteDetailsDone: boolean;
  gatewaySetupDone: boolean;
  kycSubmitted: boolean;
}

export interface BackendTransaction {
  id: string;
  orderId: string;
  customerName: string;
  customerEmail: string;
  method: 'UPI' | 'Card' | 'Netbanking' | 'Wallet';
  methodDetail: string;
  amount: number; // INR
  fee: number; // INR
  status: 'Captured' | 'Processed' | 'Authorized' | 'Pending' | 'Failed' | 'Refunded';
  description: string;
  createdAt: string;
}

export interface BackendSettlement {
  id: string;
  utr: string;
  amount: number; // INR
  fees: number; // INR
  tax: number; // INR
  netAmount: number; // INR
  status: 'Processed' | 'Processing' | 'Initiated';
  createdAt: string;
  transactionCount: number;
}

export interface BackendPaymentLink {
  id: string;
  shortUrl: string;
  title: string;
  customerName: string;
  customerEmail: string;
  amount: number; // INR
  status: 'Created' | 'Paid' | 'Expired';
  createdAt: string;
}

export interface BackendInvoice {
  id: string;
  invoiceNumber: string;
  customerName: string;
  amount: number; // INR
  dueDate: string;
  status: 'Issued' | 'Paid' | 'Draft';
}

export interface BackendPayout {
  id: string;
  beneficiary: string;
  accountMask: string;
  mode: 'IMPS' | 'NEFT' | 'UPI';
  amount: number; // INR
  status: 'Processed' | 'Queued';
  createdAt: string;
}

export interface BackendStore {
  bankingBalance: number; // INR
  onboarding: BackendOnboardingState;
  transactions: BackendTransaction[];
  settlements: BackendSettlement[];
  paymentLinks: BackendPaymentLink[];
  invoices: BackendInvoice[];
  payouts: BackendPayout[];
}

export interface BackendPresetsCatalog {
  payments: BackendPreset[];
  paymentLinks: BackendPreset[];
  invoices: BackendPreset[];
  payouts: BackendPreset[];
}

// ===========================================================================
// 1. PRESET AMOUNTS FOR BACKEND-CONTROLLED SIMULATIONS
// ===========================================================================
export const SIMULATION_PRESETS: BackendPresetsCatalog = {
  payments: [
    {
      id: 'starter_plan',
      label: 'Starter Plan (Test)',
      amount: 1499.0,
      fee: 0,
      description: 'Starter Plan Checkout (Server Preset)',
    },
    {
      id: 'growth_pack',
      label: 'Growth Pack (Test)',
      amount: 4999.0,
      fee: 0,
      description: 'Growth Pack License (Server Preset)',
    },
    {
      id: 'hardware_kit',
      label: 'Hardware Dev Kit',
      amount: 12500.0,
      fee: 0,
      description: 'Hardware Dev Kit Order (Server Preset)',
    },
    {
      id: 'enterprise_retainer',
      label: 'Enterprise Retainer',
      amount: 25000.0,
      fee: 0,
      description: 'Monthly Retainer Deposit (Server Preset)',
    },
  ],
  paymentLinks: [
    {
      id: 'link_basic',
      label: 'Quick Collect — ₹999',
      amount: 999.0,
      fee: 0,
      description: 'Standard payment link',
    },
    {
      id: 'link_consult',
      label: 'Consultation Fee — ₹3,500',
      amount: 3500.0,
      fee: 0,
      description: 'Consultation fee link',
    },
    {
      id: 'link_workshop',
      label: 'Workshop Seat — ₹7,500',
      amount: 7500.0,
      fee: 0,
      description: 'Workshop booking link',
    },
  ],
  invoices: [
    {
      id: 'inv_standard',
      label: 'Standard Retainer — ₹12,000',
      amount: 12000.0,
      fee: 0,
      description: 'Monthly service invoice',
    },
    {
      id: 'inv_project',
      label: 'Project Milestone — ₹28,500',
      amount: 28500.0,
      fee: 0,
      description: 'Project delivery invoice',
    },
    {
      id: 'inv_annual',
      label: 'Annual Contract — ₹60,000',
      amount: 60000.0,
      fee: 0,
      description: 'Annual workspace contract',
    },
  ],
  payouts: [
    {
      id: 'pout_small',
      label: 'Contractor Stipend — ₹5,000',
      amount: 5000.0,
      fee: 0,
      description: 'Standard contractor payout',
    },
    {
      id: 'pout_vendor',
      label: 'Vendor Settlement — ₹15,000',
      amount: 15000.0,
      fee: 0,
      description: 'Vendor invoice payout',
    },
    {
      id: 'pout_infra',
      label: 'Cloud Billing — ₹32,000',
      amount: 32000.0,
      fee: 0,
      description: 'Monthly infrastructure payout',
    },
  ],
};

// Maximum amount used when triggering an instant test settlement from the backend
export const INSTANT_SETTLEMENT_CAP = 15000.0;
export const INSTANT_SETTLEMENT_FALLBACK = 4500.0;

// ===========================================================================
// 2. INITIAL BALANCES & RECORDS (EDIT ANY AMOUNT OR BALANCE HERE)
// ===========================================================================
export function createInitialBackendStore(): BackendStore {
  return {
    // Banking+ (RazorpayX) available  balance in INR
    bankingBalance: 0.0,

    onboarding: {
      websiteDetailsDone: true,
      gatewaySetupDone: false,
      kycSubmitted: false,
    },

    transactions: [
      {
        id: 'pay_Q7xKp91mTn4vRs',
        orderId: 'order_Q7xK9b2cVf1hJk',
        customerName: 'Aadinath Marketing',
        customerEmail: 'aadinath00989@gmail.com',
        method: 'Netbanking',
        methodDetail: 'Aadimark09@okhdfcbank',
        amount: 20000000.00,
        fee: 0,
        status: 'Processed',
        description: 'Annual Starter Plan ',
        createdAt: '2026-12-19T14:22:00.000Z',
      },
      {
        id: 'pay_Q7xHg42pLm8nQw',
        orderId: 'order_Q7xH1z8yRt5mBn',
        customerName: 'Rahul',
        customerEmail: 'Rahul.mehta93@gmail.com',
        method: 'Card',
        methodDetail: 'VISA •••• 4242',
        amount: 1.00,
        fee: 0,
        status: 'Captured',
        description: 'Hardware Dev Kit Order #1042',
        createdAt: '2026-12-19T12:15:00.000Z',
      },
      {
        id: 'pay_Q7wZr88kPj3cTy',
        orderId: 'order_Q7wZ3f6dSa9wEr',
        customerName: 'Priya',
        customerEmail: 'priya.nair@gmail.com',
        method: 'Netbanking',
        methodDetail: 'HDFC Bank',
        amount: 2600000.00,
        fee: 0,
        status: 'Processed',
        description: 'Design Retainer Deposit',
        createdAt: '2026-12-19T09:40:00.000Z',
      },
      {
        id: 'pay_Q7vNq55tWx7bKm',
        orderId: 'order_Q7vN6h2jKl4oPq',
        customerName: 'Vikram Patel',
        customerEmail: 'vikram.patel@gmail.com',
        method: 'Wallet',
        methodDetail: 'Paytm Wallet',
        amount: 1199.0,
        fee: 0,
        status: 'Failed',
        description: 'Monthly Add-on Renewal',
        createdAt: '2026-12-18T18:55:00.000Z',
      },
      {
        id: 'pay_Q7uMc11vBn9xZs',
        orderId: 'order_Q7uM4g7rTy2eWq',
        customerName: 'Kavita Krishnan',
        customerEmail: 'kavita.k@gmail.com',
        method: 'UPI',
        methodDetail: 'kavita@ybl',
        amount: 4600.0,
        fee: 0,
        status: 'Failed',
        description: 'Duplicate Test Order',
        createdAt: '2026-12-18T15:10:00.000Z',
      },
      {
        id: 'pay_Q7tLd22cVb6nMk',
        orderId: 'order_Q7tL8p3qWs5dFg',
        customerName: 'Siddharth Rao',
        customerEmail: 'siddharth.rao@gmail.com',
        method: 'Card',
        methodDetail: 'Mastercard •••• 5100',
        amount: 19800.0,
        fee: 0,
        status: 'Failed',
        description: 'Team Workspace License ',
        createdAt: '2026-12-18T11:05:00.000Z',
      },
    ],

    settlements: [
      {
        id: 'setl_P9xAb23cDe4fGh',
        utr: 'SBINR5202612194412',
        amount: 2600000.00,
        fees: 0,
        tax: 0,
        netAmount: 2600000.00,
        status: 'Processing',
        createdAt: '2026-12-19T06:00:00.000Z',
        transactionCount: 5,
      },
      {
        id: 'setl_P8wYz67xCv8bNm',
        utr: 'HDFCR5202612179920',
        amount: 20000000.00,
        fees: 0,
        tax: 0,
        netAmount: 20000000.00,
        status: 'Processing',
        createdAt: '2026-12-17T06:00:00.000Z',
        transactionCount: 4,
      },
      {
        id: 'setl_P7vWx91zAs3dFg',
        utr: 'Pending UTR',
        amount: 14999.0,
        fees: 0,
        tax: 0,
        netAmount: 14999.0,
        status: 'Processing',
        createdAt: '2026-12-19T14:40:00.000Z',
        transactionCount: 2,
      },
    ],

    paymentLinks: [
      {
        id: 'plink_R4kLp89mNo2pQr',
        shortUrl: 'https://rzp.io/i/sim-starter-01',
        title: 'Starter Plan Checkout',
        customerName: 'Ananya Sharma',
        customerEmail: 'ananya1565656@gmail.com',
        amount: 2499.0,
        status: 'Paid',
        createdAt: '2026-12-19T10:12:00.000Z',
      },
      {
        id: 'plink_R4jKo76nMp1qRs',
        shortUrl: 'https://rzp.io/i/sim-consult-02',
        title: 'Consultation Fee (Test Link)',
        customerName: 'Arjun Verma',
        customerEmail: 'arjun4562@gmail.com',
        amount: 3500.0,
        status: 'Created',
        createdAt: '2026-12-19T08:30:00.000Z',
      },
      {
        id: 'plink_R3hJm44bVc9xZa',
        shortUrl: 'https://rzp.io/i/sim-workshop-03',
        title: 'Workshop Seat Registration',
        customerName: 'Meera Iyer',
        customerEmail: 'iyer9877678@gmail.com',
        amount: 1499.0,
        status: 'Expired',
        createdAt: '2026-12-14T16:20:00.000Z',
      },
    ],

    invoices: [
      {
        id: 'inv_K1mNb45vCx7zAs',
        invoiceNumber: 'INV-2026-014',
        customerName: 'Northstar Labs Pvt Ltd',
        amount: 45000.0,
        dueDate: '2026-12-28',
        status: 'Issued',
      },
      {
        id: 'inv_K0jHg22fDs8aQw',
        invoiceNumber: 'INV-2026-013',
        customerName: 'Kaveri Retail LLP',
        amount: 18500.0,
        dueDate: '2026-12-15',
        status: 'Paid',
      },
      {
        id: 'inv_K0hFd91cVb3nMx',
        invoiceNumber: 'INV-2026-012',
        customerName: 'Deccan Studio',
        amount: 9200.0,
        dueDate: '2026-12-30',
        status: 'Draft',
      },
    ],

    payouts: [
      {
        id: 'pout_M9kLp12qWe3rTy',
        beneficiary: 'Cloud Infra Vendor',
        accountMask: 'XXXX 8821',
        mode: 'NEFT',
        amount: 32000.0,
        status: 'Processed',
        createdAt: '2026-12-18T16:40:00.000Z',
      },
      {
        id: 'pout_M8jKo34uIo5pAs',
        beneficiary: 'Deepak Kulkarni (Contractor)',
        accountMask: 'deepak@okicici',
        mode: 'UPI',
        amount: 15000.0,
        status: 'Processed',
        createdAt: '2026-12-17T11:20:00.000Z',
      },
    ],
  };
}
