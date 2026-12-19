import React, { useEffect, useState } from 'react';
import { X, CreditCard, Smartphone, Building2, Wallet, Lock } from 'lucide-react';
import type { LedgerPreset, PaymentMethod, PaymentStatus } from '../types';
import { formatINR } from '../data/mockData';

export interface SimulatePaymentInput {
  presetId: string;
  customerName: string;
  customerEmail: string;
  method: PaymentMethod;
  status: PaymentStatus;
  description: string;
}

interface SimulatePaymentModalProps {
  open: boolean;
  presets: LedgerPreset[];
  submitting: boolean;
  onClose: () => void;
  onSubmit: (input: SimulatePaymentInput) => Promise<void>;
}

const METHODS: { id: PaymentMethod; label: string; icon: typeof CreditCard }[] = [
  { id: 'UPI', label: 'UPI', icon: Smartphone },
  { id: 'Card', label: 'Card', icon: CreditCard },
  { id: 'Netbanking', label: 'Netbanking', icon: Building2 },
  { id: 'Wallet', label: 'Wallet', icon: Wallet },
];

export function SimulatePaymentModal({
  open,
  presets,
  submitting,
  onClose,
  onSubmit,
}: SimulatePaymentModalProps) {
  const [customerName, setCustomerName] = useState('Riya Deshmukh');
  const [customerEmail, setCustomerEmail] = useState('riya.deshmukh@gmail.com');
  const [presetId, setPresetId] = useState(presets[0]?.id || '');
  const [method, setMethod] = useState<PaymentMethod>('UPI');
  const [status, setStatus] = useState<PaymentStatus>('Captured');
  const [description, setDescription] = useState('');

  useEffect(() => {
    if (presets.length > 0 && !presets.some((p) => p.id === presetId)) {
      setPresetId(presets[0].id);
    }
  }, [presets, presetId]);

  if (!open) return null;

  const selectedPreset = presets.find((p) => p.id === presetId) || presets[0];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPreset) return;
    await onSubmit({
      presetId: selectedPreset.id,
      customerName: customerName.trim() || 'Test Customer',
      customerEmail: customerEmail.trim() || 'customer@gmail.com',
      method,
      status,
      description: description.trim() || selectedPreset.description,
    });
    setDescription('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/45 backdrop-blur-[1px] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[460px] rounded-[12px] bg-white border border-[#E5E7EB] shadow-2xl overflow-hidden animate-rzp-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 bg-[#02050B] text-white flex items-center justify-between">
          <div>
            <h3 className="text-[16px] font-bold">Simulate Test Payment</h3>
            <p className="text-[12px] text-[#94A3B8]">
              Amounts are fixed on the backend · no real money involved
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close simulator"
            className="text-[#94A3B8] hover:text-white p-1"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label className="block text-[12px] font-semibold text-[#374151] mb-1">
                Customer Name
              </label>
              <input
                type="text"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                required
                className="w-full h-9 px-3 rounded-[6px] border border-[#D1D5DB] text-[13px] focus:outline-none focus:border-[#2563EB]"
              />
            </div>
            <div>
              <label className="block text-[12px] font-semibold text-[#374151] mb-1">
                Customer Email
              </label>
              <input
                type="email"
                value={customerEmail}
                onChange={(e) => setCustomerEmail(e.target.value)}
                className="w-full h-9 px-3 rounded-[6px] border border-[#D1D5DB] text-[13px] focus:outline-none focus:border-[#2563EB]"
              />
            </div>
          </div>

          <div>
            <label className="flex items-center justify-between text-[12px] font-semibold text-[#374151] mb-1">
              <span>Server-Defined Plan Amount</span>
              <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#6B7280]">
                <Lock className="w-3 h-3" />
                Backend only
              </span>
            </label>
            <select
              value={selectedPreset?.id || ''}
              onChange={(e) => setPresetId(e.target.value)}
              className="w-full h-9 px-3 rounded-[6px] border border-[#D1D5DB] bg-white text-[13px] focus:outline-none focus:border-[#2563EB]"
            >
              {presets.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.label} — {formatINR(p.amount)}
                </option>
              ))}
            </select>
            {selectedPreset && (
              <p className="mt-1.5 text-[12px] text-[#4B5563]">
                Authoritative server amount:{' '}
                <strong className="font-mono tabular-nums text-[#0F172A]">
                  {formatINR(selectedPreset.amount)}
                </strong>
              </p>
            )}
          </div>

          <div>
            <label className="block text-[12px] font-semibold text-[#374151] mb-1.5">
              Payment Method
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {METHODS.map((m) => {
                const Icon = m.icon;
                const active = method === m.id;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setMethod(m.id)}
                    className={`py-2 px-2 rounded-[6px] border text-[12px] font-semibold inline-flex items-center justify-center gap-1.5 transition-colors ${
                      active
                        ? 'border-[#2563EB] bg-[#EFF6FF] text-[#1D4ED8]'
                        : 'border-[#E5E7EB] text-[#4B5563] hover:bg-[#F9FAFB]'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{m.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label className="block text-[12px] font-semibold text-[#374151] mb-1">
                Simulated Outcome
              </label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as PaymentStatus)}
                className="w-full h-9 px-3 rounded-[6px] border border-[#D1D5DB] bg-white text-[13px] focus:outline-none focus:border-[#2563EB]"
              >
                <option value="Captured">Captured (Success)</option>
                <option value="Pending">Pending</option>
                <option value="Failed">Failed</option>
              </select>
            </div>
            <div>
              <label className="block text-[12px] font-semibold text-[#374151] mb-1">
                Order Note (Optional)
              </label>
              <input
                type="text"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder={selectedPreset?.description || 'Simulated order'}
                className="w-full h-9 px-3 rounded-[6px] border border-[#D1D5DB] text-[13px] focus:outline-none focus:border-[#2563EB]"
              />
            </div>
          </div>

          <div className="pt-2 flex items-center justify-end gap-2.5 border-t border-[#F1F5F9]">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-[6px] border border-[#E5E7EB] text-[13px] font-medium text-[#374151] hover:bg-[#F9FAFB]"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting || !selectedPreset}
              className="px-4 py-2 rounded-[6px] bg-[#2563EB] hover:bg-[#1D4ED8] disabled:opacity-50 text-white text-[13px] font-semibold transition-colors"
            >
              {submitting ? 'Creating...' : 'Create Test Payment'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
