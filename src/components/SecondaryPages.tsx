import React, { useState } from 'react';
import {
  Plus,
  Search,
  Download,
  Copy,
  CheckCircle2,
  X,
  RotateCcw,
  ArrowUpRight,
  Building2,
  QrCode,
  Tag,
  ShieldCheck,
  KeyRound,
  LogOut,
  FileSpreadsheet,
  AtSign,
  Smartphone,
  Percent,
  RefreshCw,
  GitBranch,
  Gauge,
  Lock,
} from 'lucide-react';
import type {
  DemoStore,
  LedgerSummary,
  MoreRoute,
  PaymentStatus,
  PresetsCatalog,
  SidebarRoute,
  SimulatedTransaction,
  TopNavSection,
  UserProfile,
} from '../types';
import { exportRowsToCsv, formatDateTime, formatINR } from '../data/mockData';

interface SecondaryPagesProps {
  section: TopNavSection;
  moreRoute: MoreRoute | null;
  route: SidebarRoute;
  profile: UserProfile;
  store: DemoStore;
  summary: LedgerSummary;
  presets: PresetsCatalog;
  onOpenSimulateModal: () => void;
  onRefundTransaction: (txId: string) => Promise<void>;
  onMarkSettlementNow: () => Promise<void>;
  onCreatePaymentLink: (input: { presetId: string; title: string; customerName: string }) => Promise<void>;
  onSimulatePayLink: (linkId: string) => Promise<void>;
  onCreateInvoice: (input: { presetId: string; customerName: string }) => Promise<void>;
  onCreatePayout: (input: { presetId: string; beneficiary: string; mode: 'IMPS' | 'NEFT' | 'UPI' }) => Promise<void>;
  onUpdateProfile: (next: Partial<UserProfile>) => void;
  onNavigateSidebar: (route: SidebarRoute) => void;
  onResetDemo: () => Promise<void>;
  onLogout: () => void;
  onNotify: (msg: string) => void;
}

const STATUS_STYLES: Record<string, string> = {
  Captured: 'bg-[#ECFDF5] text-[#059669]',
  Paid: 'bg-[#ECFDF5] text-[#059669]',
  Processed: 'bg-[#ECFDF5] text-[#059669]',
  Pending: 'bg-[#FEF3C7] text-[#B45309]',
  Processing: 'bg-[#FEF3C7] text-[#B45309]',
  Issued: 'bg-[#EFF6FF] text-[#1D4ED8]',
  Created: 'bg-[#EFF6FF] text-[#1D4ED8]',
  Authorized: 'bg-[#EFF6FF] text-[#1D4ED8]',
  Failed: 'bg-[#FEF2F2] text-[#DC2626]',
  Expired: 'bg-[#F3F4F6] text-[#6B7280]',
  Refunded: 'bg-[#F3E8FF] text-[#7E22CE]',
  Draft: 'bg-[#F3F4F6] text-[#4B5563]',
  Initiated: 'bg-[#EFF6FF] text-[#1D4ED8]',
  Queued: 'bg-[#FEF3C7] text-[#B45309]',
};

function StatusTag({ status }: { status: string }) {
  return (
    <span
      className={`inline-block px-2 py-0.5 rounded-[4px] text-[11.5px] font-semibold whitespace-nowrap ${
        STATUS_STYLES[status] || 'bg-[#F3F4F6] text-[#374151]'
      }`}
    >
      {status}
    </span>
  );
}

export function SecondaryPages({
  section,
  moreRoute,
  route,
  profile,
  store,
  summary,
  presets,
  onOpenSimulateModal,
  onRefundTransaction,
  onMarkSettlementNow,
  onCreatePaymentLink,
  onSimulatePayLink,
  onCreateInvoice,
  onCreatePayout,
  onUpdateProfile,
  onNavigateSidebar,
  onResetDemo,
  onLogout,
  onNotify,
}: SecondaryPagesProps) {
  const [txQuery, setTxQuery] = useState('');
  const [txStatusFilter, setTxStatusFilter] = useState<'All' | PaymentStatus>('All');
  const [selectedTx, setSelectedTx] = useState<SimulatedTransaction | null>(null);

  // Payment Links creation state (amount strictly selected from backend preset)
  const [linkTitle, setLinkTitle] = useState('');
  const [linkPresetId, setLinkPresetId] = useState(presets.paymentLinks[0]?.id || '');
  const [linkCustomer, setLinkCustomer] = useState('');
  const [showLinkForm, setShowLinkForm] = useState(false);

  // Invoice creation state (amount strictly selected from backend preset)
  const [invCustomer, setInvCustomer] = useState('');
  const [invPresetId, setInvPresetId] = useState(presets.invoices[0]?.id || '');
  const [showInvForm, setShowInvForm] = useState(false);

  // Banking+ Payout state (amount strictly selected from backend preset)
  const [payoutName, setPayoutName] = useState('');
  const [payoutPresetId, setPayoutPresetId] = useState(presets.payouts[0]?.id || '');
  const [payoutMode, setPayoutMode] = useState<'IMPS' | 'NEFT' | 'UPI'>('IMPS');

  // Account settings state
  const [nameDraft, setNameDraft] = useState(profile.name);
  const [businessDraft, setBusinessDraft] = useState(profile.businessName);
  const [websiteDraft, setWebsiteDraft] = useState(profile.websiteUrl);
  const [webhookEnabled, setWebhookEnabled] = useState(true);

  const handleCopy = (text: string, label: string) => {
    navigator.clipboard?.writeText(text).catch(() => {});
    onNotify(`${label} copied`);
  };

  // Top-level: Razorpay Home Overview
  if (section === 'home') {
    return (
      <div className="w-full max-w-[1040px] mx-auto px-5 sm:px-8 py-9 pb-24 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-[26px] font-bold text-[#0F172A] tracking-[-0.02em]">
              Razorpay Home
            </h1>
            <p className="text-[13.5px] text-[#6B7280] mt-1">
              Read-only balances and totals served from the backend ledger.
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenSimulateModal}
            className="h-10 px-4 rounded-[6px] bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-[13px] font-semibold inline-flex items-center gap-1.5 whitespace-nowrap self-start sm:self-auto"
          >
            <Plus className="w-4 h-4" />
            <span>Simulate Payment</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="rounded-[10px] border border-[#E5E7EB] bg-white p-5">
            <p className="text-[12.5px] text-[#6B7280]">Captured Payments</p>
            <p className="mt-2 text-[24px] font-bold text-[#0F172A] font-mono tabular-nums">
              {formatINR(summary.capturedVolume)}
            </p>
            <button
              type="button"
              onClick={() => onNavigateSidebar('transactions')}
              className="mt-3 text-[12.5px] font-semibold text-[#2563EB] inline-flex items-center gap-1 hover:underline"
            >
              <span>Inspect Transactions</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="rounded-[10px] border border-[#E5E7EB] bg-white p-5">
            <p className="text-[12.5px] text-[#6B7280]">Banking+ Balance</p>
            <p className="mt-2 text-[24px] font-bold text-[#0F172A] font-mono tabular-nums">
              {formatINR(summary.bankingBalance)}
            </p>
            <p className="mt-3 text-[12px] text-[#6B7280] inline-flex items-center gap-1">
              <Lock className="w-3 h-3" />
              <span>Editable in backend code only</span>
            </p>
          </div>

          <div className="rounded-[10px] border border-[#E5E7EB] bg-white p-5">
            <p className="text-[12.5px] text-[#6B7280]">Settled Batches</p>
            <p className="mt-2 text-[24px] font-bold text-[#0F172A] font-mono tabular-nums">
              {store.settlements.length}
            </p>
            <button
              type="button"
              onClick={() => onNavigateSidebar('settlements')}
              className="mt-3 text-[12.5px] font-semibold text-[#2563EB] inline-flex items-center gap-1 hover:underline"
            >
              <span>Open Settlements</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Top-level: Banking+
  if (section === 'banking') {
    const selectedPayoutPresetId =
      presets.payouts.some((p) => p.id === payoutPresetId)
        ? payoutPresetId
        : presets.payouts[0]?.id || '';

    const handlePayoutSubmit = async (e: React.FormEvent) => {
      e.preventDefault();
      if (!payoutName.trim() || !selectedPayoutPresetId) return;
      await onCreatePayout({
        presetId: selectedPayoutPresetId,
        beneficiary: payoutName.trim(),
        mode: payoutMode,
      });
      setPayoutName('');
    };

    return (
      <div className="w-full max-w-[1040px] mx-auto px-5 sm:px-8 py-9 pb-24 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-[26px] font-bold text-[#0F172A] tracking-[-0.02em]">
              Banking+ (RazorpayX Simulated)
            </h1>
            <p className="text-[13.5px] text-[#6B7280] mt-1">
              Balances and payout amounts are controlled strictly on the backend.
            </p>
          </div>
          <div className="rounded-[8px] border border-[#E5E7EB] bg-[#F8FAFC] px-4 py-2.5">
            <p className="text-[11px] font-semibold text-[#6B7280] uppercase inline-flex items-center gap-1">
              <Lock className="w-3 h-3" />
              <span>Backend Balance</span>
            </p>
            <p className="text-[20px] font-bold text-[#0F172A] font-mono tabular-nums">
              {formatINR(summary.bankingBalance)}
            </p>
          </div>
        </div>

        <form onSubmit={handlePayoutSubmit} className="rounded-[10px] border border-[#E5E7EB] bg-white p-5">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-[15px] font-bold text-[#111827]">Create Payout</h2>
            <span className="text-[11.5px] text-[#6B7280] inline-flex items-center gap-1">
              <Lock className="w-3 h-3" />
              <span>Preset amounts from server</span>
            </span>
          </div>
          <div className="mt-3 grid grid-cols-1 sm:grid-cols-4 gap-3">
            <input
              type="text"
              value={payoutName}
              onChange={(e) => setPayoutName(e.target.value)}
              placeholder="Beneficiary name"
              required
              className="h-9 px-3 rounded-[6px] border border-[#D1D5DB] text-[13px] focus:outline-none focus:border-[#2563EB]"
            />
            <select
              value={selectedPayoutPresetId}
              onChange={(e) => setPayoutPresetId(e.target.value)}
              className="h-9 px-3 rounded-[6px] border border-[#D1D5DB] bg-white text-[13px]"
            >
              {presets.payouts.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.label}
                </option>
              ))}
            </select>
            <select
              value={payoutMode}
              onChange={(e) => setPayoutMode(e.target.value as 'IMPS' | 'NEFT' | 'UPI')}
              className="h-9 px-3 rounded-[6px] border border-[#D1D5DB] bg-white text-[13px]"
            >
              <option value="IMPS">IMPS</option>
              <option value="NEFT">NEFT</option>
              <option value="UPI">UPI</option>
            </select>
            <button
              type="submit"
              className="h-9 px-4 rounded-[6px] bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-[13px] font-semibold"
            >
              Send Test Payout
            </button>
          </div>
        </form>

        <div className="rounded-[10px] border border-[#E5E7EB] bg-white overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-[13px]">
              <thead className="bg-[#F8FAFC] border-b border-[#E5E7EB] text-[12px] text-[#6B7280]">
                <tr>
                  <th className="py-3 px-4 font-semibold">Payout ID</th>
                  <th className="py-3 px-4 font-semibold">Beneficiary</th>
                  <th className="py-3 px-4 font-semibold">Mode</th>
                  <th className="py-3 px-4 font-semibold text-right">Amount</th>
                  <th className="py-3 px-4 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F1F5F9]">
                {store.payouts.map((p) => (
                  <tr key={p.id} className="hover:bg-[#FAFBFD]">
                    <td className="py-3 px-4 font-mono text-[12px] text-[#374151]">{p.id}</td>
                    <td className="py-3 px-4 font-medium text-[#111827]">
                      {p.beneficiary}
                      <span className="block text-[11.5px] text-[#6B7280] font-normal">{p.accountMask}</span>
                    </td>
                    <td className="py-3 px-4 text-[#4B5563]">{p.mode}</td>
                    <td className="py-3 px-4 text-right font-mono tabular-nums font-semibold text-[#111827]">
                      {formatINR(p.amount)}
                    </td>
                    <td className="py-3 px-4">
                      <StatusTag status={p.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  }

  // Top-level: More menu sub-routes
  if (section === 'more' && moreRoute) {
    const moreMeta: Record<MoreRoute, { title: string; subtitle: string; action: string }> = {
      payroll: {
        title: 'RazorpayX Payroll',
        subtitle: 'Preview automated salary runs, payslips, and TDS calculations in sandbox mode.',
        action: 'Simulate Payroll Run',
      },
      'magic-checkout': {
        title: 'Magic Checkout',
        subtitle: 'Test a fast 1-click checkout experience with prefilled test addresses.',
        action: 'Test Checkout Flow',
      },
      rize: {
        title: 'Razorpay Rize',
        subtitle: 'Startup incorporation checklist and founder perk previews.',
        action: 'View Checklist',
      },
      'developer-controls': {
        title: 'Developer Controls',
        subtitle: 'Manage simulated API keys, test webhook endpoints, and event logs.',
        action: 'Copy Test Key',
      },
    };
    const meta = moreMeta[moreRoute];
    return (
      <div className="w-full max-w-[920px] mx-auto px-5 sm:px-8 py-9 pb-24">
        <div className="rounded-[12px] border border-[#E5E7EB] bg-white p-7 space-y-4">
          <p className="text-[11.5px] font-semibold uppercase tracking-wider text-[#2563EB]">
            More Suite · Simulated Module
          </p>
          <h1 className="text-[24px] font-bold text-[#0F172A]">{meta.title}</h1>
          <p className="text-[14px] text-[#4B5563] leading-relaxed max-w-xl">{meta.subtitle}</p>
          <div className="pt-2 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() =>
                moreRoute === 'developer-controls'
                  ? handleCopy('rzp_test_Sim9x2Kq8mNp4vRs', 'Test API Key')
                  : onNotify(`${meta.title}: simulated action triggered`)
              }
              className="px-4 py-2 rounded-[6px] bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-[13px] font-semibold"
            >
              {meta.action}
            </button>
            <button
              type="button"
              onClick={() => onNavigateSidebar('account-settings')}
              className="px-4 py-2 rounded-[6px] border border-[#E5E7EB] text-[13px] font-medium text-[#374151] hover:bg-[#F9FAFB]"
            >
              Open Account &amp; Settings
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Payments -> Transactions
  if (route === 'transactions') {
    const filtered = store.transactions.filter((tx) => {
      const matchesStatus = txStatusFilter === 'All' || tx.status === txStatusFilter;
      const q = txQuery.trim().toLowerCase();
      const matchesQuery =
        !q ||
        tx.id.toLowerCase().includes(q) ||
        tx.customerName.toLowerCase().includes(q) ||
        tx.customerEmail.toLowerCase().includes(q) ||
        tx.method.toLowerCase().includes(q);
      return matchesStatus && matchesQuery;
    });

    return (
      <div className="w-full max-w-[1080px] mx-auto px-5 sm:px-8 py-8 pb-24 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-[24px] font-bold text-[#0F172A] tracking-[-0.02em]">Transactions</h1>
            <p className="text-[13px] text-[#6B7280] mt-0.5">
              All amounts are read-only from the backend ledger · Click any row to inspect or refund.
            </p>
          </div>
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => {
                exportRowsToCsv(
                  'razorpay-simulated-transactions.csv',
                  ['Payment ID', 'Order ID', 'Customer', 'Email', 'Method', 'Amount (INR)', 'Status', 'Created'],
                  filtered.map((t) => [t.id, t.orderId, t.customerName, t.customerEmail, t.method, t.amount, t.status, t.createdAt])
                );
                onNotify('Transactions CSV downloaded');
              }}
              className="h-9 px-3.5 rounded-[6px] border border-[#D1D5DB] bg-white hover:bg-[#F9FAFB] text-[12.5px] font-semibold text-[#374151] inline-flex items-center gap-1.5"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export CSV</span>
            </button>
            <button
              type="button"
              onClick={onOpenSimulateModal}
              className="h-9 px-4 rounded-[6px] bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-[12.5px] font-semibold inline-flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4" />
              <span>Payment Link</span>
            </button>
          </div>
        </div>

        {/* Filter bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="relative flex-1 max-w-sm">
            <Search className="w-4 h-4 text-[#9CA3AF] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={txQuery}
              onChange={(e) => setTxQuery(e.target.value)}
              placeholder="Search by Payment ID, customer, method..."
              className="w-full h-9 pl-9 pr-3 rounded-[6px] border border-[#D1D5DB] bg-white text-[13px] focus:outline-none focus:border-[#2563EB]"
            />
          </div>
          <div className="flex items-center gap-1 p-1 rounded-[8px] bg-[#F3F4F6] overflow-x-auto">
            {(['All', 'Captured', 'Pending', 'Failed', 'Refunded'] as const).map((st) => (
              <button
                key={st}
                type="button"
                onClick={() => setTxStatusFilter(st)}
                className={`px-3 py-1 rounded-[6px] text-[12px] font-semibold whitespace-nowrap transition-colors ${
                  txStatusFilter === st
                    ? 'bg-white text-[#111827] shadow-sm'
                    : 'text-[#6B7280] hover:text-[#111827]'
                }`}
              >
                {st}
              </button>
            ))}
          </div>
        </div>

        {/* Table */}
        <div className="rounded-[10px] border border-[#E5E7EB] bg-white overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-[13px]">
              <thead className="bg-[#F8FAFC] border-b border-[#E5E7EB] text-[12px] text-[#6B7280]">
                <tr>
                  <th className="py-3 px-4 font-semibold">Payment ID</th>
                  <th className="py-3 px-4 font-semibold">Customer</th>
                  <th className="py-3 px-4 font-semibold">Method</th>
                  <th className="py-3 px-4 font-semibold text-right">Amount</th>
                  <th className="py-3 px-4 font-semibold">Status</th>
                  <th className="py-3 px-4 font-semibold">Created At</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F1F5F9]">
                {filtered.length > 0 ? (
                  filtered.map((tx) => (
                    <tr
                      key={tx.id}
                      onClick={() => setSelectedTx(tx)}
                      className="hover:bg-[#F8FAFF] cursor-pointer transition-colors"
                    >
                      <td className="py-3 px-4 font-mono text-[12px] text-[#2563EB] font-medium whitespace-nowrap">
                        {tx.id}
                      </td>
                      <td className="py-3 px-4">
                        <p className="font-medium text-[#111827]">{tx.customerName}</p>
                        <p className="text-[11.5px] text-[#6B7280]">{tx.customerEmail}</p>
                      </td>
                      <td className="py-3 px-4 text-[#374151]">
                        <span className="font-medium">{tx.method}</span>
                        <span className="block text-[11.5px] text-[#6B7280]">{tx.methodDetail}</span>
                      </td>
                      <td className="py-3 px-4 text-right font-mono tabular-nums font-semibold text-[#111827] whitespace-nowrap">
                        {formatINR(tx.amount)}
                      </td>
                      <td className="py-3 px-4">
                        <StatusTag status={tx.status} />
                      </td>
                      <td className="py-3 px-4 text-[12px] text-[#6B7280] whitespace-nowrap tabular-nums">
                        {formatDateTime(tx.createdAt)}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={6} className="py-12 text-center text-[13px] text-[#6B7280]">
                      No simulated transactions match your current filter.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Transaction Inspector Drawer */}
        {selectedTx && (
          <div className="fixed inset-0 z-50 bg-black/35 flex justify-end" onClick={() => setSelectedTx(null)}>
            <div
              className="w-full max-w-[400px] h-full bg-white shadow-2xl border-l border-[#E5E7EB] p-6 overflow-y-auto flex flex-col justify-between animate-rzp-in"
              onClick={(e) => e.stopPropagation()}
            >
              <div>
                <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#E5E7EB]">
                  <div>
                    <p className="text-[11.5px] text-[#6B7280] font-semibold uppercase tracking-wide">
                      Payment Details
                    </p>
                    <p className="mt-1 font-mono text-[13.5px] font-semibold text-[#0F172A]">
                      {selectedTx.id}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedTx(null)}
                    className="text-[#6B7280] hover:text-[#111827] p-1"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="py-5 space-y-4 text-[13px]">
                  <div className="flex items-center justify-between">
                    <span className="text-[#6B7280]">Amount</span>
                    <span className="text-[20px] font-bold font-mono tabular-nums text-[#0F172A]">
                      {formatINR(selectedTx.amount)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[#6B7280]">Status</span>
                    <StatusTag status={selectedTx.status} />
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[#6B7280]">Order ID</span>
                    <span className="font-mono text-[12px] text-[#111827]">{selectedTx.orderId}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[#6B7280]">Customer</span>
                    <span className="font-medium text-[#111827]">{selectedTx.customerName}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[#6B7280]">Method</span>
                    <span className="text-[#111827]">{selectedTx.method} · {selectedTx.methodDetail}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[#6B7280]">Platform Fee</span>
                    <span className="font-mono tabular-nums text-[#059669]">{formatINR(selectedTx.fee)}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[#6B7280]">Description</span>
                    <span className="text-[#111827] text-right">{selectedTx.description}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[#6B7280]">Created</span>
                    <span className="text-[#374151] tabular-nums">{formatDateTime(selectedTx.createdAt)}</span>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-[#E5E7EB] flex flex-col gap-2">
                {selectedTx.status === 'Captured' && (
                  <button
                    type="button"
                    onClick={async () => {
                      await onRefundTransaction(selectedTx.id);
                      setSelectedTx({ ...selectedTx, status: 'Refunded' });
                    }}
                    className="w-full py-2.5 rounded-[6px] bg-[#7E22CE] hover:bg-[#6B21A8] text-white text-[13px] font-semibold"
                  >
                    Simulate Full Refund
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => handleCopy(selectedTx.id, 'Payment ID')}
                  className="w-full py-2 rounded-[6px] border border-[#D1D5DB] text-[13px] font-medium text-[#374151] hover:bg-[#F9FAFB] inline-flex items-center justify-center gap-1.5"
                >
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy Payment ID</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  // Payments -> Settlements
  if (route === 'settlements') {
    return (
      <div className="w-full max-w-[1040px] mx-auto px-5 sm:px-8 py-8 pb-24 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-[24px] font-bold text-[#0F172A] tracking-[-0.02em]">Settlements</h1>
            <p className="text-[13px] text-[#6B7280] mt-0.5">
              Settlement balances and batch caps are computed exclusively on the backend.
            </p>
          </div>
          <button
            type="button"
            onClick={onMarkSettlementNow}
            className="h-9 px-4 rounded-[6px] bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-[12.5px] font-semibold whitespace-nowrap self-start sm:self-auto"
          >
            Trigger Instant Test Settlement
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="rounded-[10px] border border-[#E5E7EB] bg-white p-4">
            <p className="text-[12px] text-[#6B7280]">Total Settled (Backend)</p>
            <p className="mt-1 text-[20px] font-bold font-mono tabular-nums text-[#0F172A]">
              {formatINR(summary.settledTotal)}
            </p>
          </div>
          <div className="rounded-[10px] border border-[#E5E7EB] bg-white p-4">
            <p className="text-[12px] text-[#6B7280]">Settlement Cycle</p>
            <p className="mt-1 text-[20px] font-bold text-[#0F172A]">T+2 Days</p>
          </div>
          <div className="rounded-[10px] border border-[#E5E7EB] bg-white p-4">
            <p className="text-[12px] text-[#6B7280]">Active Batches</p>
            <p className="mt-1 text-[20px] font-bold font-mono tabular-nums text-[#0F172A]">
              {store.settlements.length}
            </p>
          </div>
        </div>

        <div className="rounded-[10px] border border-[#E5E7EB] bg-white overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-[13px]">
              <thead className="bg-[#F8FAFC] border-b border-[#E5E7EB] text-[12px] text-[#6B7280]">
                <tr>
                  <th className="py-3 px-4 font-semibold">Settlement ID</th>
                  <th className="py-3 px-4 font-semibold">UTR</th>
                  <th className="py-3 px-4 font-semibold text-right">Net Amount</th>
                  <th className="py-3 px-4 font-semibold text-right">Payments</th>
                  <th className="py-3 px-4 font-semibold">Status</th>
                  <th className="py-3 px-4 font-semibold">Created</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F1F5F9]">
                {store.settlements.map((s) => (
                  <tr key={s.id} className="hover:bg-[#FAFBFD]">
                    <td className="py-3 px-4 font-mono text-[12px] text-[#2563EB] font-medium">{s.id}</td>
                    <td className="py-3 px-4 font-mono text-[12px] text-[#4B5563]">{s.utr}</td>
                    <td className="py-3 px-4 text-right font-mono tabular-nums font-semibold text-[#111827]">
                      {formatINR(s.netAmount)}
                    </td>
                    <td className="py-3 px-4 text-right font-mono tabular-nums text-[#4B5563]">
                      {s.transactionCount}
                    </td>
                    <td className="py-3 px-4"><StatusTag status={s.status} /></td>
                    <td className="py-3 px-4 text-[12px] text-[#6B7280] whitespace-nowrap">
                      {formatDateTime(s.createdAt)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  }

  // Payments -> Reports
  if (route === 'reports') {
    const methodCounts = ['UPI', 'Card', 'Netbanking', 'Wallet'].map((m) => {
      const subset = store.transactions.filter((t) => t.method === m);
      return {
        method: m,
        count: subset.length,
        volume: subset.reduce((s, t) => s + t.amount, 0),
      };
    });

    return (
      <div className="w-full max-w-[1000px] mx-auto px-5 sm:px-8 py-8 pb-24 space-y-6">
        <div>
          <h1 className="text-[24px] font-bold text-[#0F172A] tracking-[-0.02em]">Reports</h1>
          <p className="text-[13px] text-[#6B7280] mt-0.5">
            Download CSV exports of your backend-managed ledger activity.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-[10px] border border-[#E5E7EB] bg-white p-5 flex items-start justify-between gap-4">
            <div>
              <h2 className="text-[15px] font-bold text-[#111827]">Payments Ledger Report</h2>
              <p className="text-[12.5px] text-[#6B7280] mt-1">
                {store.transactions.length} simulated rows including IDs, methods, and statuses.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                exportRowsToCsv(
                  'payments-report.csv',
                  ['ID', 'Order ID', 'Customer', 'Method', 'Amount', 'Status'],
                  store.transactions.map((t) => [t.id, t.orderId, t.customerName, t.method, t.amount, t.status])
                );
                onNotify('Payments report downloaded');
              }}
              className="px-3.5 py-2 rounded-[6px] bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-[12.5px] font-semibold inline-flex items-center gap-1.5 shrink-0"
            >
              <Download className="w-3.5 h-3.5" />
              <span>CSV</span>
            </button>
          </div>

          <div className="rounded-[10px] border border-[#E5E7EB] bg-white p-5 flex items-start justify-between gap-4">
            <div>
              <h2 className="text-[15px] font-bold text-[#111827]">Settlements Report</h2>
              <p className="text-[12.5px] text-[#6B7280] mt-1">
                {store.settlements.length} simulated batches with UTR numbers and net payouts.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                exportRowsToCsv(
                  'settlements-report.csv',
                  ['ID', 'UTR', 'Net Amount', 'Count', 'Status'],
                  store.settlements.map((s) => [s.id, s.utr, s.netAmount, s.transactionCount, s.status])
                );
                onNotify('Settlements report downloaded');
              }}
              className="px-3.5 py-2 rounded-[6px] bg-[#0F172A] hover:bg-[#1E293B] text-white text-[12.5px] font-semibold inline-flex items-center gap-1.5 shrink-0"
            >
              <Download className="w-3.5 h-3.5" />
              <span>CSV</span>
            </button>
          </div>
        </div>

        <div className="rounded-[10px] border border-[#E5E7EB] bg-white overflow-hidden">
          <div className="px-5 py-3.5 border-b border-[#E5E7EB]">
            <h2 className="text-[14px] font-bold text-[#111827]">Volume by Payment Method</h2>
          </div>
          <div className="divide-y divide-[#F1F5F9]">
            {methodCounts.map((row) => (
              <div key={row.method} className="px-5 py-3.5 flex items-center justify-between text-[13px]">
                <span className="font-semibold text-[#111827]">{row.method}</span>
                <div className="flex items-center gap-6">
                  <span className="text-[#6B7280] tabular-nums">{row.count} orders</span>
                  <span className="font-mono font-semibold tabular-nums text-[#0F172A] min-w-[110px] text-right">
                    {formatINR(row.volume)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Payments -> Payment Links
  if (route === 'payment-links') {
    const selectedLinkPresetId =
      presets.paymentLinks.some((p) => p.id === linkPresetId)
        ? linkPresetId
        : presets.paymentLinks[0]?.id || '';

    const handleAddLink = async (e: React.FormEvent) => {
      e.preventDefault();
      if (!linkTitle.trim() || !selectedLinkPresetId) return;
      await onCreatePaymentLink({
        presetId: selectedLinkPresetId,
        title: linkTitle.trim(),
        customerName: linkCustomer.trim() || 'Guest Customer',
      });
      setLinkTitle('');
      setLinkCustomer('');
      setShowLinkForm(false);
    };

    return (
      <div className="w-full max-w-[1040px] mx-auto px-5 sm:px-8 py-8 pb-24 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-2.5 flex-wrap">
            <h1 className="text-[24px] font-bold text-[#0F172A] tracking-[-0.02em]">Payment Links</h1>
            <span className="px-2 py-0.5 rounded-[4px] bg-[#D9F2EA] text-[#0D7A5F] text-[11px] font-semibold">
              New Update
            </span>
          </div>
          <button
            type="button"
            onClick={() => setShowLinkForm((s) => !s)}
            className="h-9 px-4 rounded-[6px] bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-[12.5px] font-semibold inline-flex items-center gap-1.5 self-start sm:self-auto"
          >
            <Plus className="w-4 h-4" />
            <span>Create Payment Link</span>
          </button>
        </div>

        {showLinkForm && (
          <form onSubmit={handleAddLink} className="rounded-[10px] border border-[#BFDBFE] bg-[#F8FAFF] p-5 grid grid-cols-1 sm:grid-cols-4 gap-3">
            <input
              type="text"
              value={linkTitle}
              onChange={(e) => setLinkTitle(e.target.value)}
              placeholder="Link purpose / title"
              required
              className="h-9 px-3 rounded-[6px] border border-[#D1D5DB] bg-white text-[13px]"
            />
            <input
              type="text"
              value={linkCustomer}
              onChange={(e) => setLinkCustomer(e.target.value)}
              placeholder="Customer name"
              className="h-9 px-3 rounded-[6px] border border-[#D1D5DB] bg-white text-[13px]"
            />
            <select
              value={selectedLinkPresetId}
              onChange={(e) => setLinkPresetId(e.target.value)}
              className="h-9 px-3 rounded-[6px] border border-[#D1D5DB] bg-white text-[13px]"
            >
              {presets.paymentLinks.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.label}
                </option>
              ))}
            </select>
            <button
              type="submit"
              className="h-9 px-4 rounded-[6px] bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-[13px] font-semibold"
            >
              Generate Link
            </button>
          </form>
        )}

        <div className="rounded-[10px] border border-[#E5E7EB] bg-white overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-[13px]">
              <thead className="bg-[#F8FAFC] border-b border-[#E5E7EB] text-[12px] text-[#6B7280]">
                <tr>
                  <th className="py-3 px-4 font-semibold">Link Title</th>
                  <th className="py-3 px-4 font-semibold">Short URL</th>
                  <th className="py-3 px-4 font-semibold text-right">Amount</th>
                  <th className="py-3 px-4 font-semibold">Status</th>
                  <th className="py-3 px-4 font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F1F5F9]">
                {store.paymentLinks.map((lnk) => (
                  <tr key={lnk.id} className="hover:bg-[#FAFBFD]">
                    <td className="py-3 px-4">
                      <p className="font-semibold text-[#111827]">{lnk.title}</p>
                      <p className="text-[11.5px] text-[#6B7280]">{lnk.customerName}</p>
                    </td>
                    <td className="py-3 px-4 font-mono text-[12px] text-[#2563EB]">{lnk.shortUrl}</td>
                    <td className="py-3 px-4 text-right font-mono tabular-nums font-semibold">
                      {formatINR(lnk.amount)}
                    </td>
                    <td className="py-3 px-4"><StatusTag status={lnk.status} /></td>
                    <td className="py-3 px-4 text-right whitespace-nowrap space-x-2">
                      <button
                        type="button"
                        onClick={() => handleCopy(lnk.shortUrl, 'Payment Link URL')}
                        className="text-[12px] font-semibold text-[#374151] hover:text-[#111827]"
                      >
                        Copy
                      </button>
                      {lnk.status === 'Created' && (
                        <button
                          type="button"
                          onClick={() => onSimulatePayLink(lnk.id)}
                          className="text-[12px] font-semibold text-[#2563EB] hover:underline"
                        >
                          Simulate Pay
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  }

  // Payments -> Invoices
  if (route === 'invoices') {
    const selectedInvoicePresetId =
      presets.invoices.some((p) => p.id === invPresetId)
        ? invPresetId
        : presets.invoices[0]?.id || '';

    const handleAddInvoice = async (e: React.FormEvent) => {
      e.preventDefault();
      if (!invCustomer.trim() || !selectedInvoicePresetId) return;
      await onCreateInvoice({
        presetId: selectedInvoicePresetId,
        customerName: invCustomer.trim(),
      });
      setInvCustomer('');
      setShowInvForm(false);
    };

    return (
      <div className="w-full max-w-[1000px] mx-auto px-5 sm:px-8 py-8 pb-24 space-y-5">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h1 className="text-[24px] font-bold text-[#0F172A] tracking-[-0.02em]">Invoices</h1>
            <p className="text-[13px] text-[#6B7280]">
              Invoice amounts are locked to server-defined presets.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowInvForm((s) => !s)}
            className="h-9 px-4 rounded-[6px] bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-[12.5px] font-semibold inline-flex items-center gap-1.5"
          >
            <Plus className="w-4 h-4" />
            <span>New Invoice</span>
          </button>
        </div>

        {showInvForm && (
          <form onSubmit={handleAddInvoice} className="rounded-[10px] border border-[#BFDBFE] bg-[#F8FAFF] p-4 grid grid-cols-1 sm:grid-cols-3 gap-3">
            <input
              type="text"
              value={invCustomer}
              onChange={(e) => setInvCustomer(e.target.value)}
              placeholder="Client / Company name"
              required
              className="h-9 px-3 rounded-[6px] border border-[#D1D5DB] bg-white text-[13px]"
            />
            <select
              value={selectedInvoicePresetId}
              onChange={(e) => setInvPresetId(e.target.value)}
              className="h-9 px-3 rounded-[6px] border border-[#D1D5DB] bg-white text-[13px]"
            >
              {presets.invoices.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.label}
                </option>
              ))}
            </select>
            <button
              type="submit"
              className="h-9 px-4 rounded-[6px] bg-[#2563EB] text-white text-[13px] font-semibold hover:bg-[#1D4ED8]"
            >
              Issue Simulated Invoice
            </button>
          </form>
        )}

        <div className="rounded-[10px] border border-[#E5E7EB] bg-white overflow-hidden">
          <table className="w-full text-left text-[13px]">
            <thead className="bg-[#F8FAFC] border-b border-[#E5E7EB] text-[12px] text-[#6B7280]">
              <tr>
                <th className="py-3 px-4 font-semibold">Invoice #</th>
                <th className="py-3 px-4 font-semibold">Customer</th>
                <th className="py-3 px-4 font-semibold text-right">Amount</th>
                <th className="py-3 px-4 font-semibold">Due Date</th>
                <th className="py-3 px-4 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F1F5F9]">
              {store.invoices.map((inv) => (
                <tr key={inv.id} className="hover:bg-[#FAFBFD]">
                  <td className="py-3 px-4 font-mono text-[12px] font-semibold text-[#2563EB]">
                    {inv.invoiceNumber}
                  </td>
                  <td className="py-3 px-4 font-medium text-[#111827]">{inv.customerName}</td>
                  <td className="py-3 px-4 text-right font-mono tabular-nums font-semibold">
                    {formatINR(inv.amount)}
                  </td>
                  <td className="py-3 px-4 text-[#6B7280] tabular-nums">{inv.dueDate}</td>
                  <td className="py-3 px-4"><StatusTag status={inv.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  // Payments -> Account & Settings
  if (route === 'account-settings') {
    const handleSaveSettings = (e: React.FormEvent) => {
      e.preventDefault();
      const updatedName = nameDraft.trim() || profile.name;
      onUpdateProfile({
        name: updatedName,
        initials: updatedName.slice(0, 2).toUpperCase(),
        businessName: businessDraft.trim() || profile.businessName,
        websiteUrl: websiteDraft.trim() || profile.websiteUrl,
      });
      onNotify('Account profile updated');
    };

    return (
      <div className="w-full max-w-[880px] mx-auto px-5 sm:px-8 py-8 pb-24 space-y-6">
        <div>
          <h1 className="text-[24px] font-bold text-[#0F172A] tracking-[-0.02em]">
            Account &amp; Settings
          </h1>
          <p className="text-[13px] text-[#6B7280] mt-0.5">
            All balances and monetary amounts are editable strictly in backend code (server/ledgerConfig.ts).
          </p>
        </div>

        <form onSubmit={handleSaveSettings} className="rounded-[10px] border border-[#E5E7EB] bg-white p-6 space-y-4">
          <div className="flex items-center gap-2 text-[15px] font-bold text-[#111827]">
            <ShieldCheck className="w-4 h-4 text-[#2563EB]" />
            <span>Business Profile</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[12px] font-semibold text-[#374151] mb-1">Display Name</label>
              <input
                type="text"
                value={nameDraft}
                onChange={(e) => setNameDraft(e.target.value)}
                className="w-full h-9 px-3 rounded-[6px] border border-[#D1D5DB] text-[13px] focus:outline-none focus:border-[#2563EB]"
              />
            </div>
            <div>
              <label className="block text-[12px] font-semibold text-[#374151] mb-1">Login Email</label>
              <input
                type="email"
                value={profile.email}
                disabled
                className="w-full h-9 px-3 rounded-[6px] border border-[#E5E7EB] bg-[#F9FAFB] text-[13px] text-[#6B7280]"
              />
            </div>
            <div>
              <label className="block text-[12px] font-semibold text-[#374151] mb-1">Business Name</label>
              <input
                type="text"
                value={businessDraft}
                onChange={(e) => setBusinessDraft(e.target.value)}
                className="w-full h-9 px-3 rounded-[6px] border border-[#D1D5DB] text-[13px] focus:outline-none focus:border-[#2563EB]"
              />
            </div>
            <div>
              <label className="block text-[12px] font-semibold text-[#374151] mb-1">Website URL</label>
              <input
                type="url"
                value={websiteDraft}
                onChange={(e) => setWebsiteDraft(e.target.value)}
                className="w-full h-9 px-3 rounded-[6px] border border-[#D1D5DB] text-[13px] focus:outline-none focus:border-[#2563EB]"
              />
            </div>
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              className="px-4 py-2 rounded-[6px] bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-[13px] font-semibold"
            >
              Save Changes
            </button>
          </div>
        </form>

        <div className="rounded-[10px] border border-[#E5E7EB] bg-white p-6 space-y-4">
          <div className="flex items-center gap-2 text-[15px] font-bold text-[#111827]">
            <KeyRound className="w-4 h-4 text-[#2563EB]" />
            <span>API Keys &amp; Webhooks (Test Mode)</span>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-[8px] border border-[#E5E7EB] bg-[#F8FAFC] p-3.5">
            <div>
              <p className="text-[11.5px] text-[#6B7280] font-semibold">Simulated Key ID</p>
              <code className="font-mono text-[13px] text-[#0F172A]">rzp_test_Sim9x2Kq8mNp4vRs</code>
            </div>
            <button
              type="button"
              onClick={() => handleCopy('rzp_test_Sim9x2Kq8mNp4vRs', 'Key ID')}
              className="px-3 py-1.5 rounded-[6px] border border-[#D1D5DB] bg-white text-[12px] font-semibold text-[#374151] hover:bg-[#F9FAFB] inline-flex items-center gap-1.5 self-start sm:self-auto"
            >
              <Copy className="w-3.5 h-3.5" />
              <span>Copy</span>
            </button>
          </div>
          <label className="flex items-center justify-between pt-1 cursor-pointer">
            <span className="text-[13px] font-medium text-[#374151]">
              Enable simulated webhook event previews
            </span>
            <input
              type="checkbox"
              checked={webhookEnabled}
              onChange={(e) => {
                setWebhookEnabled(e.target.checked);
                onNotify(e.target.checked ? 'Simulated webhooks enabled' : 'Simulated webhooks paused');
              }}
              className="w-4 h-4 accent-[#2563EB]"
            />
          </label>
        </div>

        <div className="rounded-[10px] border border-[#E5E7EB] bg-white p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-[14.5px] font-bold text-[#111827]">Sandbox Session Controls</h2>
            <p className="text-[12.5px] text-[#6B7280]">
              Reload backend defaults from <code className="font-mono">server/ledgerConfig.ts</code> or log out.
            </p>
          </div>
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onResetDemo}
              className="px-3.5 py-2 rounded-[6px] border border-[#D1D5DB] text-[12.5px] font-semibold text-[#374151] hover:bg-[#F9FAFB] inline-flex items-center gap-1.5"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Demo Data</span>
            </button>
            <button
              type="button"
              onClick={onLogout}
              className="px-3.5 py-2 rounded-[6px] bg-[#DC2626] hover:bg-[#B91C1C] text-white text-[12.5px] font-semibold inline-flex items-center gap-1.5"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Log out</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Remaining Payment Products
  const PRODUCT_INFO: Record<string, { title: string; desc: string; cta: string; icon: typeof QrCode; sampleValue?: string }> = {
    'payment-pages': {
      title: 'Payment Pages',
      desc: 'Create hosted checkout pages with zero code. Perfect for events, courses, and digital products.',
      cta: 'Simulate Checkout',
      icon: FileSpreadsheet,
    },
    'razorpay-me': {
      title: 'Razorpay.me Link',
      desc: 'Share one memorable payment handle with customers across WhatsApp, email, or Instagram.',
      cta: 'Copy Handle Link',
      icon: AtSign,
      sampleValue: `https://razorpay.me/@${profile.name.toLowerCase().replace(/\s+/g, '')}sim`,
    },
    pos: {
      title: 'POS',
      desc: 'Simulated in-store card and UPI terminal management for retail counters.',
      cta: 'Simulate Terminal Tap',
      icon: Smartphone,
    },
    'payment-button': {
      title: 'Payment Button',
      desc: 'Drop a single Pay Now button snippet onto any HTML page, WordPress site, or blog.',
      cta: 'Copy Button Snippet',
      icon: Tag,
      sampleValue: '<script src="https://checkout.razorpay.com/v1/payment-button.js" data-payment_button_id="pl_simDemo01"></script>',
    },
    affordability: {
      title: 'Affordability',
      desc: 'Configure simulated EMI, No-Cost EMI, and instant cashback banners for product pages.',
      cta: 'Simulate Order',
      icon: Percent,
    },
    'qr-codes': {
      title: 'QR Codes',
      desc: 'Generate static or dynamic UPI Bharat QR codes linked to test orders.',
      cta: 'Simulate QR Scan',
      icon: QrCode,
    },
    subscriptions: {
      title: 'Subscriptions',
      desc: 'Manage recurring monthly/yearly billing plans with simulated autopay mandates.',
      cta: 'Simulate Plan Charge',
      icon: RefreshCw,
    },
    'smart-collect': {
      title: 'Smart Collect',
      desc: 'Auto-reconcile NEFT, RTGS, and IMPS transfers via simulated virtual account numbers.',
      cta: 'Simulate Transfer',
      icon: Building2,
    },
    route: {
      title: 'Route',
      desc: 'Split incoming test payments automatically across marketplace vendors and partners.',
      cta: 'Simulate Split Transfer',
      icon: GitBranch,
    },
    optimizer: {
      title: 'Optimizer',
      desc: 'Rule-based payment routing simulator across multiple gateway processors.',
      cta: 'Simulate Routed Payment',
      icon: Gauge,
    },
  };

  const info = PRODUCT_INFO[route] || PRODUCT_INFO['payment-pages'];
  const Icon = info.icon;

  return (
    <div className="w-full max-w-[920px] mx-auto px-5 sm:px-8 py-9 pb-24">
      <div className="rounded-[12px] border border-[#E5E7EB] bg-white p-7 space-y-5">
        <div className="flex items-start gap-4">
          <div className="w-11 h-11 rounded-[10px] bg-[#EFF6FF] text-[#2563EB] inline-flex items-center justify-center shrink-0">
            <Icon className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-[24px] font-bold text-[#0F172A] tracking-[-0.02em]">{info.title}</h1>
            <p className="mt-1 text-[14px] text-[#4B5563] leading-relaxed max-w-xl">{info.desc}</p>
          </div>
        </div>

        {info.sampleValue && (
          <div className="rounded-[8px] border border-[#E5E7EB] bg-[#F8FAFC] px-4 py-3 flex items-center justify-between gap-3">
            <code className="font-mono text-[12px] text-[#0F172A] truncate">{info.sampleValue}</code>
            <button
              type="button"
              onClick={() => handleCopy(info.sampleValue!, info.title)}
              className="text-[12px] font-semibold text-[#2563EB] hover:underline shrink-0 inline-flex items-center gap-1"
            >
              <Copy className="w-3.5 h-3.5" />
              <span>Copy</span>
            </button>
          </div>
        )}

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <button
            type="button"
            onClick={() => {
              if (info.sampleValue) {
                handleCopy(info.sampleValue, info.title);
              } else {
                onOpenSimulateModal();
              }
            }}
            className="px-4 py-2 rounded-[6px] bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-[13px] font-semibold inline-flex items-center gap-1.5"
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>{info.cta}</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigateSidebar('home')}
            className="px-4 py-2 rounded-[6px] border border-[#E5E7EB] text-[13px] font-medium text-[#374151] hover:bg-[#F9FAFB]"
          >
            Back to Home
          </button>
        </div>
      </div>
    </div>
  );
}
