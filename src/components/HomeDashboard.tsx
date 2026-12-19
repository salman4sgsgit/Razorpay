import React, { useState } from 'react';
import {
  Globe,
  Link2,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  Check,
  ExternalLink,
  Plus,
  Copy,
  CheckCircle2,
  X,
} from 'lucide-react';
import type { LedgerSummary, OnboardingState, SidebarRoute, UserProfile } from '../types';
import { formatINR } from '../data/mockData';

interface HomeDashboardProps {
  profile: UserProfile;
  onboarding: OnboardingState;
  summary: LedgerSummary;
  onUpdateOnboarding: (next: Partial<OnboardingState>) => void;
  onUpdateProfile: (next: Partial<UserProfile>) => void;
  onNavigate: (route: SidebarRoute) => void;
  onOpenSimulateModal: () => void;
  onNotify: (msg: string) => void;
}

const OFFER_BANNER_IMG = '/src/assets/images/home_offer_banner_1797693671937.jpg';

export function HomeDashboard({
  profile,
  onboarding,
  summary,
  onUpdateOnboarding,
  onUpdateProfile,
  onNavigate,
  onOpenSimulateModal,
  onNotify,
}: HomeDashboardProps) {
  const [openStep, setOpenStep] = useState<number>(2);
  const [bannerImgFailed, setBannerImgFailed] = useState(false);
  const [websiteDraft, setWebsiteDraft] = useState(profile.websiteUrl);
  const [businessDraft, setBusinessDraft] = useState(profile.businessName);
  const [activeInfoModal, setActiveInfoModal] = useState<null | 'integrate' | 'plugins' | 'developer' | 'docs'>(null);
  const [copiedKey, setCopiedKey] = useState(false);

  const completedCount =
    Number(onboarding.websiteDetailsDone) +
    Number(onboarding.gatewaySetupDone) +
    Number(onboarding.kycSubmitted);
  const remainingCount = 3 - completedCount;

  const handleSaveWebsiteDetails = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateProfile({
      businessName: businessDraft.trim() || profile.businessName,
      websiteUrl: websiteDraft.trim() || profile.websiteUrl,
    });
    onUpdateOnboarding({ websiteDetailsDone: true });
    onNotify('Website details saved in test mode');
  };

  const handleCopyTestKey = () => {
    navigator.clipboard?.writeText('rzp_test_Sim9x2Kq8mNp4vRs').catch(() => {});
    setCopiedKey(true);
    onNotify(' API Key ID copied to clipboard');
    setTimeout(() => setCopiedKey(false), 1800);
  };

  return (
    <div className="w-full max-w-[900px] mx-auto px-5 sm:px-8 pt-9 pb-24">
      {/* Welcome Hero Block — matches Screenshot 3 centered layout */}
      <div className="text-center">
        <h1 className="text-[28px] sm:text-[32px] font-bold tracking-[-0.025em] text-[#0F172A] leading-tight">
          Hey {profile.name}, welcome to Razorpay.
        </h1>

        <div className="mt-3.5 flex flex-wrap items-center justify-center gap-2 text-[14px] text-[#374151]">
          <span className="inline-flex items-center -space-x-1">
            <span className="w-7 h-7 rounded-full bg-[#E8F1FE] text-[#2563EB] inline-flex items-center justify-center ring-2 ring-white">
              <Globe className="w-3.5 h-3.5" />
            </span>
            <span className="w-7 h-7 rounded-full bg-[#DCEAFF] text-[#1D4ED8] inline-flex items-center justify-center ring-2 ring-white">
              <Link2 className="w-3.5 h-3.5" />
            </span>
          </span>
          <span>
            You picked {profile.category}, so we&apos;ll set it up first.
          </span>
        </div>

        <p className="mt-2 text-[14px] text-[#374151]">
          Explore other payment options with Zero* Platform Fees{' '}
          <button
            type="button"
            onClick={() => onNavigate('payment-links')}
            className="inline-flex items-center gap-1 font-semibold text-[#111827] hover:text-[#2563EB] transition-colors"
          >
            <span>View all</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </p>
      </div>

      {/* Horizontal divider */}
      <div className="my-7 border-b border-[#E5E7EB]" />

      {/* 2-Column Setup Header + Promo Banner matching Screenshot 3 */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="max-w-[440px]">
          <h2 className="text-[22px] sm:text-[24px] font-bold tracking-[-0.02em] text-[#0F172A] leading-[1.28]">
            {remainingCount === 0
              ? 'Your website checkout is all set.'
              : `You're just ${remainingCount} ${remainingCount === 1 ? 'step' : 'steps'} from accepting your payments on your website.`}
          </h2>
          <p className="mt-1.5 text-[13px] text-[#6B7280]">
            Complete your setup before the offer ends.
          </p>
          <span className="mt-3 inline-block px-2.5 py-1 rounded-[5px] bg-[#EBEEF2] text-[#374151] text-[11px] font-bold tracking-[0.04em] tabular-nums">
            {completedCount}/3 COMPLETED
          </span>
        </div>

        {/* Right Promotional Card — ZERO PLATFORM FEES* */}
        <div className="relative w-full md:w-[348px] h-[118px] shrink-0 rounded-[8px] overflow-hidden bg-[#1D4ED8] shadow-[0_2px_10px_rgba(29,78,216,0.16)] select-none">
          {!bannerImgFailed ? (
            <img
              src={OFFER_BANNER_IMG}
              alt="Business owner working on laptop"
              referrerPolicy="no-referrer"
              onError={() => setBannerImgFailed(true)}
              className="absolute inset-0 w-full h-full object-cover object-[72%_25%]"
            />
          ) : (
            <div className="absolute inset-0 bg-gradient-to-r from-[#1D4ED8] via-[#2563EB] to-[#3B82F6]" />
          )}

          {/* Crisp angled blue left shape matching reference */}
          <div
            className="absolute inset-y-0 left-0 w-[64%] bg-gradient-to-br from-[#2357F5] to-[#1D4ED8]"
            style={{
              clipPath: 'polygon(0 0, 82% 0, 96% 100%, 0% 100%)',
            }}
          />
          <div
            className="absolute top-0 left-[44%] w-12 h-full bg-[#60A5FA]/20 pointer-events-none"
            style={{
              clipPath: 'polygon(30% 0, 100% 0, 65% 100%, 0% 100%)',
            }}
          />

          <div className="relative z-10 h-full flex flex-col justify-between p-4 pr-20 text-white">
            <div className="font-extrabold italic leading-[1.02] tracking-[-0.02em] text-[18px]">
              <div>ZERO</div>
              <div>PLATFORM</div>
              <div>FEES*</div>
            </div>
            <span className="text-[10px] text-white/85 font-medium">*T&amp;C Apply</span>
          </div>

          {/* Scalloped Limited Period Offer Stamp */}
          <div className="absolute right-2.5 bottom-2.5 w-[56px] h-[56px] rounded-full bg-white/95 border-2 border-dashed border-[#60A5FA] shadow-sm flex items-center justify-center p-1 text-center z-10">
            <span className="text-[7px] leading-[1.15] font-extrabold uppercase tracking-[0.03em] text-[#1D4ED8]">
              Limited
              <br />
              Period
              <br />
              Offer
            </span>
          </div>
        </div>
      </div>

      {/* Onboarding Accordion Container matching Screenshot 3 */}
      <div className="mt-6 rounded-[12px] border border-[#E5E7EB] bg-white shadow-[0_1px_3px_rgba(16,24,40,0.04)] overflow-hidden divide-y divide-[#E5E7EB]">
        {/* Step 1: Add your website details */}
        <div>
          <button
            type="button"
            onClick={() => setOpenStep((s) => (s === 1 ? 0 : 1))}
            className="w-full px-5 sm:px-6 py-4 flex items-center justify-between gap-4 hover:bg-[#FAFAFB] transition-colors text-left"
          >
            <div className="flex items-center gap-3.5">
              {onboarding.websiteDetailsDone ? (
                <span className="w-[26px] h-[26px] rounded-full bg-[#E1F7EC] text-[#059669] inline-flex items-center justify-center shrink-0">
                  <Check className="w-4 h-4 stroke-[2.5]" />
                </span>
              ) : (
                <span className="w-[26px] h-[26px] rounded-full border border-dashed border-[#9CA3AF] text-[#6B7280] text-[12px] font-semibold inline-flex items-center justify-center shrink-0">
                  1
                </span>
              )}
              <span className="text-[15.5px] font-bold text-[#111827]">
                Add your website details
              </span>
            </div>
            {openStep === 1 ? (
              <ChevronUp className="w-4 h-4 text-[#4B5563] shrink-0" />
            ) : (
              <ChevronDown className="w-4 h-4 text-[#4B5563] shrink-0" />
            )}
          </button>

          {openStep === 1 && (
            <form onSubmit={handleSaveWebsiteDetails} className="px-6 pb-5 pt-1 bg-[#FAFBFD] border-t border-[#F1F5F9]">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-3">
                <div>
                  <label className="block text-[12px] font-semibold text-[#374151] mb-1">
                    Business Name
                  </label>
                  <input
                    type="text"
                    value={businessDraft}
                    onChange={(e) => setBusinessDraft(e.target.value)}
                    className="w-full h-9 px-3 rounded-[6px] border border-[#D1D5DB] bg-white text-[13px] focus:outline-none focus:border-[#2563EB]"
                  />
                </div>
                <div>
                  <label className="block text-[12px] font-semibold text-[#374151] mb-1">
                    Website URL ()
                  </label>
                  <input
                    type="url"
                    value={websiteDraft}
                    onChange={(e) => setWebsiteDraft(e.target.value)}
                    className="w-full h-9 px-3 rounded-[6px] border border-[#D1D5DB] bg-white text-[13px] focus:outline-none focus:border-[#2563EB]"
                  />
                </div>
              </div>
              <div className="mt-4 flex items-center justify-end gap-2.5">
                <button
                  type="submit"
                  className="px-4 py-1.5 rounded-[6px] bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-[12.5px] font-semibold transition-colors"
                >
                  Save Details
                </button>
              </div>
            </form>
          )}
        </div>

        {/* Step 2: Set up your payment gateway (Expanded by default matching Screenshot 3) */}
        <div>
          <div className="px-5 sm:px-6 py-4 flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => setOpenStep((s) => (s === 2 ? 0 : 2))}
              className="flex items-center gap-3.5 text-left min-w-0 flex-1"
            >
              {onboarding.gatewaySetupDone ? (
                <span className="w-[26px] h-[26px] rounded-full bg-[#E1F7EC] text-[#059669] inline-flex items-center justify-center shrink-0">
                  <Check className="w-4 h-4 stroke-[2.5]" />
                </span>
              ) : (
                <span className="w-[26px] h-[26px] rounded-full border-[1.5px] border-dashed border-[#3B82F6] text-[#2563EB] text-[12px] font-bold inline-flex items-center justify-center shrink-0">
                  2
                </span>
              )}
              <span className="text-[15.5px] font-bold text-[#111827] truncate">
                Set up your payment gateway
              </span>
              <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-[4px] bg-[#ECFDF5] text-[#059669] text-[11.5px] font-semibold whitespace-nowrap shrink-0">
                <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]" />
                Live
              </span>
            </button>

            <div className="flex items-center gap-4 shrink-0">
              <button
                type="button"
                onClick={() => setActiveInfoModal('docs')}
                className="hidden sm:inline-flex items-center gap-1 text-[13px] font-semibold text-[#1D4ED8] hover:underline whitespace-nowrap"
              >
                <span>Go to Razorpay Docs</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setOpenStep((s) => (s === 2 ? 0 : 2))}
                aria-label="Toggle step 2"
                className="text-[#4B5563] hover:text-[#111827]"
              >
                {openStep === 2 ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {openStep === 2 && (
            <div className="px-5 sm:px-6 pb-6 pt-1">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                {/* Primary Left Integration Card matching Screenshot 3 */}
                <div className="md:col-span-6 relative rounded-[10px] border border-[#DCE7FE] bg-gradient-to-br from-[#F6F9FF] via-[#EEF5FF] to-[#E6F0FF] p-5 overflow-hidden flex flex-col justify-between min-h-[168px]">
                  {/* Subtle decorative ₹ growth arrow vector */}
                  <svg
                    className="absolute right-2 bottom-0 w-32 h-24 text-[#C7DCFE] pointer-events-none select-none"
                    viewBox="0 0 140 100"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path d="M18 86L62 46L82 60L124 14" stroke="currentColor" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" opacity="0.55" />
                    <path d="M104 14H124V34" stroke="currentColor" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" opacity="0.55" />
                    <text x="58" y="88" fill="currentColor" fontSize="34" fontWeight="700" opacity="0.6">₹</text>
                  </svg>

                  <div className="relative z-10 max-w-[290px]">
                    <p className="text-[12px] font-medium text-[#6B7280]">
                      Payment Integration for custom website
                    </p>
                    <h3 className="mt-2.5 text-[15.5px] font-bold text-[#111827]">
                      Start collecting payments in 1 click
                    </h3>
                    <p className="mt-1.5 text-[12.5px] text-[#4B5563] leading-relaxed">
                      Integrate Razorpay Payments to your website and start collecting payments.
                    </p>
                  </div>

                  <div className="relative z-10 mt-5 flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => setActiveInfoModal('integrate')}
                      className="px-4 py-2 rounded-[6px] bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-[12.5px] font-semibold transition-colors"
                    >
                      {onboarding.gatewaySetupDone ? 'View API Keys' : 'Start Integration'}
                    </button>
                    {!onboarding.gatewaySetupDone && (
                      <button
                        type="button"
                        onClick={() => {
                          onUpdateOnboarding({ gatewaySetupDone: true });
                          onNotify('Step 2 marked complete ');
                        }}
                        className="px-3 py-2 rounded-[6px] text-[12.5px] font-semibold text-[#1D4ED8] hover:bg-[#DCEAFE]/60 transition-colors"
                      >
                        Mark Complete
                      </button>
                    )}
                  </div>
                </div>

                {/* Middle Card: Web-builder */}
                <button
                  type="button"
                  onClick={() => setActiveInfoModal('plugins')}
                  className="md:col-span-3 rounded-[10px] border border-[#E5E7EB] hover:border-[#BFDBFE] hover:bg-[#FAFBFD] bg-white p-5 text-left flex flex-col justify-between min-h-[168px] transition-colors"
                >
                  <div>
                    <p className="text-[12px] font-medium text-[#6B7280]">Web-builder</p>
                    <h3 className="mt-2.5 text-[15px] font-bold text-[#111827] leading-snug">
                      Built using Shopify, WooCommerce or Wix?
                    </h3>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1 text-[12.5px] font-semibold text-[#2563EB]">
                    <span>Explore Plugins</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </button>

                {/* Right Card: Technical step */}
                <button
                  type="button"
                  onClick={() => setActiveInfoModal('developer')}
                  className="md:col-span-3 rounded-[10px] border border-[#E5E7EB] hover:border-[#BFDBFE] hover:bg-[#FAFBFD] bg-white p-5 text-left flex flex-col justify-between min-h-[168px] transition-colors"
                >
                  <div>
                    <p className="text-[12px] font-medium text-[#6B7280]">Technical step</p>
                    <h3 className="mt-2.5 text-[15px] font-bold text-[#111827] leading-snug">
                      You may need some help to integrate
                    </h3>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1 text-[12.5px] font-semibold text-[#2563EB]">
                    <span>Share guide</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Step 3: Submit KYC (Collapsed) */}
        <div>
          <button
            type="button"
            onClick={() => setOpenStep((s) => (s === 3 ? 0 : 3))}
            className="w-full px-5 sm:px-6 py-4 flex items-center justify-between gap-4 hover:bg-[#FAFAFB] transition-colors text-left"
          >
            <div className="flex items-center gap-3.5">
              {onboarding.kycSubmitted ? (
                <span className="w-[26px] h-[26px] rounded-full bg-[#E1F7EC] text-[#059669] inline-flex items-center justify-center shrink-0">
                  <Check className="w-4 h-4 stroke-[2.5]" />
                </span>
              ) : (
                <span className="w-[26px] h-[26px] rounded-full border border-dashed border-[#9CA3AF] text-[#6B7280] text-[12px] font-semibold inline-flex items-center justify-center shrink-0">
                  3
                </span>
              )}
              <span className="text-[15.5px] font-bold text-[#111827]">
                Complete  KYC verification
              </span>
            </div>
            {openStep === 3 ? (
              <ChevronUp className="w-4 h-4 text-[#4B5563] shrink-0" />
            ) : (
              <ChevronDown className="w-4 h-4 text-[#4B5563] shrink-0" />
            )}
          </button>

          {openStep === 3 && (
            <div className="px-6 pb-5 pt-3 bg-[#FAFBFD] border-t border-[#F1F5F9] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="text-[13px] text-[#4B5563]">
                No real documents are requested in this test dashboard. You can KYC approval to complete your setup bar.
              </p>
              <button
                type="button"
                onClick={() => {
                  onUpdateOnboarding({ kycSubmitted: !onboarding.kycSubmitted });
                  onNotify(
                    onboarding.kycSubmitted
                      ? ' KYC reset to pending'
                      : ' KYC marked verified'
                  );
                }}
                className="px-4 py-2 rounded-[6px] bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-[12.5px] font-semibold whitespace-nowrap shrink-0"
              >
                {onboarding.kycSubmitted ? 'Mark Pending' : ' Verification'}
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Compact  Testing Strip below the fold */}
      <div className="mt-8 pt-6 border-t border-[#E5E7EB]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
          <div>
            <h3 className="text-[15px] font-bold text-[#111827]"> Account Snapshot</h3>
            <p className="text-[12.5px] text-[#6B7280]">
              Test transactions update instantly across Home, Transactions, Settlements, and Reports.
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenSimulateModal}
            className="h-9 px-4 rounded-[6px] bg-[#0F172A] hover:bg-[#1E293B] text-white text-[12.5px] font-semibold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
          >
            <Plus className="w-4 h-4" />
            <span> Payment</span>
          </button>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 border border-[#E5E7EB] rounded-[10px] divide-y sm:divide-y-0 sm:divide-x divide-[#E5E7EB] bg-white overflow-hidden">
          <button
            type="button"
            onClick={() => onNavigate('transactions')}
            className="p-4 text-left hover:bg-[#F9FAFB] transition-colors"
          >
            <p className="text-[12px] text-[#6B7280]">Captured Volume</p>
            <p className="mt-1 text-[19px] font-bold text-[#0F172A] font-mono tabular-nums">
              {formatINR(summary.capturedVolume)}
            </p>
          </button>
          <button
            type="button"
            onClick={() => onNavigate('transactions')}
            className="p-4 text-left hover:bg-[#F9FAFB] transition-colors"
          >
            <p className="text-[12px] text-[#6B7280]">Pending Payments</p>
            <p className="mt-1 text-[19px] font-bold text-[#0F172A] font-mono tabular-nums">
              {formatINR(summary.pendingVolume)}
            </p>
          </button>
          <button
            type="button"
            onClick={() => onNavigate('transactions')}
            className="p-4 text-left hover:bg-[#F9FAFB] transition-colors"
          >
            <p className="text-[12px] text-[#6B7280]">Total Test Orders</p>
            <p className="mt-1 text-[19px] font-bold text-[#0F172A] font-mono tabular-nums">
              {summary.totalOrders}
            </p>
          </button>
          <button
            type="button"
            onClick={() => onNavigate('payment-links')}
            className="p-4 text-left hover:bg-[#F9FAFB] transition-colors"
          >
            <p className="text-[12px] text-[#6B7280]">Active Payment Links</p>
            <p className="mt-1 text-[19px] font-bold text-[#0F172A] font-mono tabular-nums">
              {summary.activeLinksCount}
            </p>
          </button>
        </div>
      </div>

      {/* Onboarding Action Modal */}
      {activeInfoModal && (
        <div
          className="fixed inset-0 z-50 bg-black/40 backdrop-blur-[1px] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setActiveInfoModal(null)}
        >
          <div
            className="w-full max-w-[460px] rounded-[12px] bg-white border border-[#E5E7EB] shadow-xl p-6 animate-rzp-in"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <h3 className="text-[17px] font-bold text-[#0F172A]">
                {activeInfoModal === 'integrate' && ' API Integration'}
                {activeInfoModal === 'plugins' && 'Web-Builder Plugins (Preview)'}
                {activeInfoModal === 'developer' && 'Share Integration Guide'}
                {activeInfoModal === 'docs' && 'Razorpay Test Sandbox Docs'}
              </h3>
              <button
                type="button"
                onClick={() => setActiveInfoModal(null)}
                className="text-[#6B7280] hover:text-[#111827] p-1 -m-1 rounded"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {activeInfoModal === 'integrate' && (
              <div className="mt-4 space-y-4">
                <p className="text-[13px] text-[#4B5563]">
                  Use this mock Test Key ID to preview custom checkout integration flows. No real API calls are made.
                </p>
                <div className="rounded-[8px] border border-[#E5E7EB] bg-[#F8FAFC] p-3 flex items-center justify-between gap-3">
                  <code className="font-mono text-[12.5px] text-[#0F172A]">
                    rzp_test_Sim9x2Kq8mNp4vRs
                  </code>
                  <button
                    type="button"
                    onClick={handleCopyTestKey}
                    className="inline-flex items-center gap-1 text-[12px] font-semibold text-[#2563EB] hover:underline shrink-0"
                  >
                    {copiedKey ? <CheckCircle2 className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedKey ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>
                <div className="flex justify-end gap-2.5 pt-1">
                  <button
                    type="button"
                    onClick={() => setActiveInfoModal(null)}
                    className="px-4 py-2 rounded-[6px] border border-[#E5E7EB] text-[13px] font-medium text-[#374151]"
                  >
                    Close
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onUpdateOnboarding({ gatewaySetupDone: true });
                      setActiveInfoModal(null);
                      onNotify('Payment gateway step marked complete');
                    }}
                    className="px-4 py-2 rounded-[6px] bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-[13px] font-semibold"
                  >
                    Complete Setup Step
                  </button>
                </div>
              </div>
            )}

            {activeInfoModal === 'plugins' && (
              <div className="mt-4 space-y-2.5 text-[13px] text-[#374151]">
                {['Shopify Payments App ', 'WooCommerce Checkout Plugin', 'Wix Store Integration'].map((plugin) => (
                  <div key={plugin} className="p-3 rounded-[8px] border border-[#E5E7EB] flex items-center justify-between">
                    <span className="font-medium">{plugin}</span>
                    <button
                      type="button"
                      onClick={() => {
                        onNotify(`Copied setup instructions for ${plugin}`);
                        setActiveInfoModal(null);
                      }}
                      className="text-[12px] font-semibold text-[#2563EB] hover:underline"
                    >
                      Copy Guide
                    </button>
                  </div>
                ))}
              </div>
            )}

            {activeInfoModal === 'developer' && (
              <div className="mt-4 space-y-3 text-[13px] text-[#4B5563]">
                <p>Share mock test credentials and checkout instructions with your developer to validate UI flows.</p>
                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      handleCopyTestKey();
                      setActiveInfoModal(null);
                    }}
                    className="px-4 py-2 rounded-[6px] bg-[#2563EB] text-white text-[13px] font-semibold hover:bg-[#1D4ED8]"
                  >
                    Copy Share Link
                  </button>
                </div>
              </div>
            )}

            {activeInfoModal === 'docs' && (
              <div className="mt-4 space-y-3 text-[13px] text-[#4B5563] leading-relaxed">
                <p>This app is  the Razorpay Payments dashboard completely in-browser with zero real charges.</p>
                <p>Navigate to <strong>Transactions</strong> to inspect orders, trigger refunds, or use <strong>Payment Links</strong> to generate shareable test links.</p>
                <div className="flex justify-end pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      setActiveInfoModal(null);
                      onNavigate('transactions');
                    }}
                    className="px-4 py-2 rounded-[6px] bg-[#2563EB] text-white text-[13px] font-semibold"
                  >
                    Open Transactions
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
