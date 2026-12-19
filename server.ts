import express from 'express';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer as createViteServer } from 'vite';
import {
  createInitialBackendStore,
  INSTANT_SETTLEMENT_CAP,
  INSTANT_SETTLEMENT_FALLBACK,
  SIMULATION_PRESETS,
} from './server/ledgerConfig.ts';
import type { BackendStore, BackendTransaction } from './server/ledgerConfig.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProduction = process.env.NODE_ENV === 'production';

// Authoritative server-side store (seeded from /server/ledgerConfig.ts)
let store: BackendStore = createInitialBackendStore();

const ALLOWED_METHODS = new Set(['UPI', 'Card', 'Netbanking', 'Wallet'] as const);
const ALLOWED_STATUSES = new Set(['Captured', 'Pending', 'Failed'] as const);
const ALLOWED_PAYOUT_MODES = new Set(['IMPS', 'NEFT', 'UPI'] as const);

const METHOD_DETAILS: Record<'UPI' | 'Card' | 'Netbanking' | 'Wallet', string> = {
  UPI: 'customer@okhdfcbank',
  Card: 'VISA •••• 4242',
  Netbanking: 'ICICI Bank',
  Wallet: 'Paytm Wallet',
};

function randomId(prefix: string): string {
  const raw = crypto.randomBytes(10).toString('base64url').slice(0, 14);
  return `${prefix}_${raw}`;
}

function sanitizeText(value: unknown, fallback: string, maxLen = 120): string {
  if (typeof value !== 'string') return fallback;
  const trimmed = value.trim();
  return trimmed ? trimmed.slice(0, maxLen) : fallback;
}

function computeSummary(current: BackendStore) {
  const capturedVolume = current.transactions
    .filter((t) => t.status === 'Captured' || t.status === 'Processed')
    .reduce((sum, t) => sum + t.amount, 0);
  const pendingVolume = current.transactions
    .filter((t) => t.status === 'Pending')
    .reduce((sum, t) => sum + t.amount, 0);
  const settledTotal = current.settlements
    .filter((s) => s.status === 'Processed')
    .reduce((sum, s) => sum + s.netAmount, 0);
  const activeLinksCount = current.paymentLinks.filter((l) => l.status === 'Created').length;

  return {
    bankingBalance: current.bankingBalance,
    capturedVolume,
    pendingVolume,
    settledTotal,
    totalOrders: current.transactions.length,
    activeLinksCount,
  };
}

function buildLedgerPayload() {
  return {
    store,
    summary: computeSummary(store),
    presets: SIMULATION_PRESETS,
  };
}

async function startServer() {
  const app = express();
  app.disable('x-powered-by');
  app.use(express.json({ limit: '64kb' }));

  // Read authoritative balances, amounts, and simulation presets
  app.get('/api/ledger', (_req, res) => {
    res.json(buildLedgerPayload());
  });

  // Simulate payment — amount and fee strictly come from backend presets
  app.post('/api/transactions/simulate', (req, res) => {
    const presetId = typeof req.body?.presetId === 'string' ? req.body.presetId : '';
    const preset = SIMULATION_PRESETS.payments.find((p) => p.id === presetId);
    if (!preset) {
      res.status(400).json({ error: 'Invalid payment preset selected.' });
      return;
    }

    const rawMethod = req.body?.method;
    const method: BackendTransaction['method'] =
      typeof rawMethod === 'string' && ALLOWED_METHODS.has(rawMethod as BackendTransaction['method'])
        ? (rawMethod as BackendTransaction['method'])
        : 'UPI';

    const rawStatus = req.body?.status;
    const status: BackendTransaction['status'] =
      typeof rawStatus === 'string' && ALLOWED_STATUSES.has(rawStatus as 'Captured' | 'Pending' | 'Failed')
        ? (rawStatus as 'Captured' | 'Pending' | 'Failed')
        : 'Captured';

    const tx: BackendTransaction = {
      id: randomId('pay'),
      orderId: randomId('order'),
      customerName: sanitizeText(req.body?.customerName, 'Test Customer', 80),
      customerEmail: sanitizeText(req.body?.customerEmail, 'customer@example.com', 120),
      method,
      methodDetail: METHOD_DETAILS[method],
      amount: preset.amount, // Backend-controlled only
      fee: preset.fee, // Backend-controlled only
      status,
      description: sanitizeText(req.body?.description, preset.description, 120),
      createdAt: new Date().toISOString(),
    };

    store.transactions.unshift(tx);
    if (tx.status === 'Captured') {
      store.bankingBalance += tx.amount;
    }

    res.status(201).json({ transaction: tx, ...buildLedgerPayload() });
  });

  // Refund a captured transaction (server verifies state transition)
  app.post('/api/transactions/:id/refund', (req, res) => {
    const txId = sanitizeText(req.params.id, '', 64);
    const target = store.transactions.find((t) => t.id === txId);
    if (!target) {
      res.status(404).json({ error: 'Transaction not found.' });
      return;
    }
    if (target.status !== 'Captured') {
      res.status(409).json({ error: 'Only captured transactions can be refunded.' });
      return;
    }

    target.status = 'Refunded';
    store.bankingBalance = Math.max(0, store.bankingBalance - target.amount);

    res.json({ transaction: target, ...buildLedgerPayload() });
  });

  // Trigger an instant simulated settlement using server-computed amounts
  app.post('/api/settlements/trigger', (_req, res) => {
    const capturedTransactions = store.transactions.filter((t) => t.status === 'Captured');
    const capturedTotal = capturedTransactions.reduce((sum, t) => sum + t.amount, 0);
    const amount =
      capturedTotal > 0
        ? Math.min(capturedTotal, INSTANT_SETTLEMENT_CAP)
        : INSTANT_SETTLEMENT_FALLBACK;

    const utrDigits = crypto.randomInt(100000, 999999);
    const settlement = {
      id: randomId('setl'),
      utr: `SBINR52026${utrDigits}`,
      amount,
      fees: 0,
      tax: 0,
      netAmount: amount,
      status: 'Processed' as const,
      createdAt: new Date().toISOString(),
      transactionCount: Math.max(1, capturedTransactions.length),
    };

    store.settlements.unshift(settlement);
    res.status(201).json({ settlement, ...buildLedgerPayload() });
  });

  // Create payment link — amount strictly comes from backend LINK presets
  app.post('/api/payment-links', (req, res) => {
    const presetId = typeof req.body?.presetId === 'string' ? req.body.presetId : '';
    const preset = SIMULATION_PRESETS.paymentLinks.find((p) => p.id === presetId);
    if (!preset) {
      res.status(400).json({ error: 'Invalid payment link preset selected.' });
      return;
    }

    const link = {
      id: randomId('plink'),
      shortUrl: `https://rzp.io/i/sim-${crypto.randomBytes(3).toString('hex')}`,
      title: sanitizeText(req.body?.title, preset.description, 100),
      customerName: sanitizeText(req.body?.customerName, 'Guest Customer', 80),
      customerEmail: sanitizeText(req.body?.customerEmail, 'customer@example.com', 120),
      amount: preset.amount, // Backend-controlled only
      status: 'Created' as const,
      createdAt: new Date().toISOString(),
    };

    store.paymentLinks.unshift(link);
    res.status(201).json({ paymentLink: link, ...buildLedgerPayload() });
  });

  // Mark a payment link paid using the server-stored link amount
  app.post('/api/payment-links/:id/pay', (req, res) => {
    const linkId = sanitizeText(req.params.id, '', 64);
    const link = store.paymentLinks.find((l) => l.id === linkId);
    if (!link) {
      res.status(404).json({ error: 'Payment link not found.' });
      return;
    }
    if (link.status !== 'Created') {
      res.status(409).json({ error: 'Payment link is no longer payable.' });
      return;
    }

    link.status = 'Paid';
    const tx: BackendTransaction = {
      id: randomId('pay'),
      orderId: randomId('order'),
      customerName: link.customerName,
      customerEmail: link.customerEmail,
      method: 'UPI',
      methodDetail: 'simlink@okaxis',
      amount: link.amount, // Server-stored link amount
      fee: 0,
      status: 'Captured',
      description: link.title,
      createdAt: new Date().toISOString(),
    };

    store.transactions.unshift(tx);
    store.bankingBalance += link.amount;

    res.json({ paymentLink: link, transaction: tx, ...buildLedgerPayload() });
  });

  // Issue invoice — amount strictly comes from backend INVOICE presets
  app.post('/api/invoices', (req, res) => {
    const presetId = typeof req.body?.presetId === 'string' ? req.body.presetId : '';
    const preset = SIMULATION_PRESETS.invoices.find((p) => p.id === presetId);
    if (!preset) {
      res.status(400).json({ error: 'Invalid invoice preset selected.' });
      return;
    }

    const invoice = {
      id: randomId('inv'),
      invoiceNumber: `INV-2026-0${store.invoices.length + 15}`,
      customerName: sanitizeText(req.body?.customerName, 'Client Company', 100),
      amount: preset.amount, // Backend-controlled only
      dueDate: '2026-12-31',
      status: 'Issued' as const,
    };

    store.invoices.unshift(invoice);
    res.status(201).json({ invoice, ...buildLedgerPayload() });
  });

  // Create payout — amount strictly comes from backend PAYOUT presets
  app.post('/api/payouts', (req, res) => {
    const presetId = typeof req.body?.presetId === 'string' ? req.body.presetId : '';
    const preset = SIMULATION_PRESETS.payouts.find((p) => p.id === presetId);
    if (!preset) {
      res.status(400).json({ error: 'Invalid payout preset selected.' });
      return;
    }

    const rawMode = req.body?.mode;
    const mode: 'IMPS' | 'NEFT' | 'UPI' =
      typeof rawMode === 'string' && ALLOWED_PAYOUT_MODES.has(rawMode as 'IMPS' | 'NEFT' | 'UPI')
        ? (rawMode as 'IMPS' | 'NEFT' | 'UPI')
        : 'IMPS';

    if (store.bankingBalance < preset.amount) {
      res.status(409).json({ error: 'Insufficient backend virtual balance for this payout.' });
      return;
    }

    const payout = {
      id: randomId('pout'),
      beneficiary: sanitizeText(req.body?.beneficiary, 'Test Beneficiary', 100),
      accountMask: mode === 'UPI' ? 'vendor@okaxis' : 'XXXX 4412',
      mode,
      amount: preset.amount, // Backend-controlled only
      status: 'Processed' as const,
      createdAt: new Date().toISOString(),
    };

    store.payouts.unshift(payout);
    store.bankingBalance -= preset.amount;

    res.status(201).json({ payout, ...buildLedgerPayload() });
  });

  // Update boolean onboarding flags only
  app.patch('/api/onboarding', (req, res) => {
    if (typeof req.body?.websiteDetailsDone === 'boolean') {
      store.onboarding.websiteDetailsDone = req.body.websiteDetailsDone;
    }
    if (typeof req.body?.gatewaySetupDone === 'boolean') {
      store.onboarding.gatewaySetupDone = req.body.gatewaySetupDone;
    }
    if (typeof req.body?.kycSubmitted === 'boolean') {
      store.onboarding.kycSubmitted = req.body.kycSubmitted;
    }
    res.json(buildLedgerPayload());
  });

  // Reset backend store back to /server/ledgerConfig.ts defaults
  app.post('/api/reset', (_req, res) => {
    store = createInitialBackendStore();
    res.json(buildLedgerPayload());
  });

  // Explicit 404 for unknown API routes
  app.all('/api/*', (_req, res) => {
    res.status(404).json({ error: 'API route not found.' });
  });

  if (!isProduction) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    if (fs.existsSync(distDir)) {
      app.use(express.static(distDir));
      app.get('*', (_req, res) => {
        res.sendFile(path.join(distDir, 'index.html'));
      });
    }
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Razorpay Test Dashboard server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
