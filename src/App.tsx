import { useCallback, useEffect, useState } from 'react';
import { LoginScreen } from './components/LoginScreen';
import { TopNav } from './components/TopNav';
import { ALL_SIDEBAR_ITEMS, Sidebar } from './components/Sidebar';
import { HomeDashboard } from './components/HomeDashboard';
import { SecondaryPages } from './components/SecondaryPages';
import { SimulatePaymentModal } from './components/SimulatePaymentModal';
import type { SimulatePaymentInput } from './components/SimulatePaymentModal';
import { SupportWidget } from './components/SupportWidget';
import { Toast } from './components/Toast';
import type {
  LedgerPayload,
  MoreRoute,
  OnboardingState,
  SidebarRoute,
  TopNavSection,
  UserProfile,
} from './types';

const STORAGE_PROFILE_KEY = 'rzp_sim_profile_v1';

function loadProfile(): UserProfile | null {
  try {
    const raw = localStorage.getItem(STORAGE_PROFILE_KEY);
    return raw ? (JSON.parse(raw) as UserProfile) : null;
  } catch {
    return null;
  }
}

export default function App() {
  const [profile, setProfile] = useState<UserProfile | null>(() => loadProfile());
  const [ledger, setLedger] = useState<LedgerPayload | null>(null);
  const [ledgerLoading, setLedgerLoading] = useState(false);
  const [ledgerError, setLedgerError] = useState<string | null>(null);
  const [mutating, setMutating] = useState(false);

  const [topSection, setTopSection] = useState<TopNavSection>('payments');
  const [moreRoute, setMoreRoute] = useState<MoreRoute | null>(null);
  const [sidebarRoute, setSidebarRoute] = useState<SidebarRoute>('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [simulateModalOpen, setSimulateModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Clean up any legacy client-side balance storage from earlier versions
  useEffect(() => {
    try {
      localStorage.removeItem('rzp_sim_store_v1');
    } catch {
      // ignore storage errors
    }
  }, []);

  useEffect(() => {
    try {
      if (profile) {
        localStorage.setItem(STORAGE_PROFILE_KEY, JSON.stringify(profile));
      } else {
        localStorage.removeItem(STORAGE_PROFILE_KEY);
      }
    } catch {
      // ignore storage errors
    }
  }, [profile]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 3200);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const notify = useCallback((msg: string) => setToastMessage(msg), []);

  const fetchLedger = useCallback(async () => {
    setLedgerLoading(true);
    setLedgerError(null);
    try {
      const res = await fetch('/api/ledger', { cache: 'no-store' });
      if (!res.ok) {
        throw new Error(`Server returned ${res.status}`);
      }
      const data = (await res.json()) as LedgerPayload;
      setLedger(data);
    } catch (err) {
      setLedgerError(err instanceof Error ? err.message : 'Unable to reach backend ledger.');
    } finally {
      setLedgerLoading(false);
    }
  }, []);

  useEffect(() => {
    if (profile) {
      void fetchLedger();
    }
  }, [profile, fetchLedger]);

  const callLedgerMutation = async (
    url: string,
    method: 'POST' | 'PATCH',
    body: Record<string, unknown> | undefined,
    successMsg: string
  ) => {
    setMutating(true);
    try {
      const res = await fetch(url, {
        method,
        headers: body ? { 'Content-Type': 'application/json' } : undefined,
        body: body ? JSON.stringify(body) : undefined,
      });
      const data = await res.json();
      if (!res.ok) {
        notify(typeof data?.error === 'string' ? data.error : 'Request failed');
        return;
      }
      setLedger({ store: data.store, summary: data.summary, presets: data.presets });
      notify(successMsg);
    } catch {
      notify('Could not reach backend server');
    } finally {
      setMutating(false);
    }
  };

  const handleLoginSuccess = (newProfile: UserProfile) => {
    setProfile(newProfile);
    setTopSection('payments');
    setSidebarRoute('home');
    setMoreRoute(null);
  };

  const handleLogout = () => {
    setProfile(null);
    setLedger(null);
    setMobileMenuOpen(false);
    setSimulateModalOpen(false);
    notify('Logged out of simulated session');
  };

  const handleResetDemo = async () => {
    await callLedgerMutation('/api/reset', 'POST', undefined, 'Backend ledger reset to server config');
  };

  const handleUpdateOnboarding = async (next: Partial<OnboardingState>) => {
    await callLedgerMutation('/api/onboarding', 'PATCH', next, 'Onboarding status updated');
  };

  const handleUpdateProfile = (next: Partial<UserProfile>) => {
    setProfile((prev) => (prev ? { ...prev, ...next } : prev));
  };

  const handleCreateTransaction = async (input: SimulatePaymentInput) => {
    await callLedgerMutation(
      '/api/transactions/simulate',
      'POST',
      {
        presetId: input.presetId,
        customerName: input.customerName,
        customerEmail: input.customerEmail,
        method: input.method,
        status: input.status,
        description: input.description,
      },
      'Simulated payment recorded by backend'
    );
  };

  const handleRefundTransaction = async (txId: string) => {
    await callLedgerMutation(
      `/api/transactions/${encodeURIComponent(txId)}/refund`,
      'POST',
      undefined,
      'Refund processed by backend'
    );
  };

  const handleTriggerSettlement = async () => {
    await callLedgerMutation(
      '/api/settlements/trigger',
      'POST',
      undefined,
      'Instant settlement calculated by backend'
    );
  };

  const handleCreatePaymentLink = async (input: {
    presetId: string;
    title: string;
    customerName: string;
  }) => {
    await callLedgerMutation(
      '/api/payment-links',
      'POST',
      input,
      'Payment link created using server preset'
    );
  };

  const handleSimulatePayLink = async (linkId: string) => {
    await callLedgerMutation(
      `/api/payment-links/${encodeURIComponent(linkId)}/pay`,
      'POST',
      undefined,
      'Payment link marked paid by backend'
    );
  };

  const handleCreateInvoice = async (input: { presetId: string; customerName: string }) => {
    await callLedgerMutation(
      '/api/invoices',
      'POST',
      input,
      'Invoice issued using server preset'
    );
  };

  const handleCreatePayout = async (input: {
    presetId: string;
    beneficiary: string;
    mode: 'IMPS' | 'NEFT' | 'UPI';
  }) => {
    await callLedgerMutation(
      '/api/payouts',
      'POST',
      input,
      `Simulated ${input.mode} payout processed by backend`
    );
  };

  // Unauthenticated View: Exact 2-step Razorpay Login Flow
  if (!profile) {
    return (
      <>
        <LoginScreen onLoginSuccess={handleLoginSuccess} onNotify={notify} />
        <Toast message={toastMessage} onDismiss={() => setToastMessage(null)} />
      </>
    );
  }

  return (
    <div className="h-screen w-full flex flex-col bg-white overflow-hidden">
      <TopNav
        activeSection={topSection}
        activeMoreRoute={moreRoute}
        profile={profile}
        searchItems={ALL_SIDEBAR_ITEMS.map((item) => ({
          id: item.id,
          label: item.label,
          group: item.group,
        }))}
        onSelectSection={(sec) => {
          setTopSection(sec);
          if (sec !== 'more') setMoreRoute(null);
        }}
        onSelectMoreRoute={(route) => {
          setTopSection('more');
          setMoreRoute(route);
        }}
        onNavigateSidebar={(route) => {
          setTopSection('payments');
          setMoreRoute(null);
          setSidebarRoute(route);
        }}
        onOpenSimulateModal={() => setSimulateModalOpen(true)}
        onLogout={handleLogout}
        onResetDemo={() => {
          void handleResetDemo();
        }}
        onToggleMobileMenu={() => setMobileMenuOpen((o) => !o)}
      />

      <div className="flex-1 flex min-h-0 overflow-hidden">
        {topSection === 'payments' && (
          <Sidebar
            activeRoute={sidebarRoute}
            mobileOpen={mobileMenuOpen}
            onSelect={(route) => setSidebarRoute(route)}
            onCloseMobile={() => setMobileMenuOpen(false)}
          />
        )}

        <main className="flex-1 min-w-0 h-full overflow-y-auto rzp-scroll bg-white">
          {ledgerLoading && !ledger ? (
            <div className="h-full flex items-center justify-center p-8 text-[14px] text-[#6B7280]">
              Loading balances from backend...
            </div>
          ) : ledgerError && !ledger ? (
            <div className="h-full flex flex-col items-center justify-center p-8 gap-3 text-center">
              <p className="text-[14px] font-semibold text-[#DC2626]">{ledgerError}</p>
              <button
                type="button"
                onClick={() => void fetchLedger()}
                className="px-4 py-2 rounded-[6px] bg-[#2563EB] text-white text-[13px] font-semibold hover:bg-[#1D4ED8]"
              >
                Retry
              </button>
            </div>
          ) : ledger ? (
            topSection === 'payments' && sidebarRoute === 'home' ? (
              <HomeDashboard
                profile={profile}
                onboarding={ledger.store.onboarding}
                summary={ledger.summary}
                onUpdateOnboarding={(next) => {
                  void handleUpdateOnboarding(next);
                }}
                onUpdateProfile={handleUpdateProfile}
                onNavigate={(route) => setSidebarRoute(route)}
                onOpenSimulateModal={() => setSimulateModalOpen(true)}
                onNotify={notify}
              />
            ) : (
              <SecondaryPages
                section={topSection}
                moreRoute={moreRoute}
                route={sidebarRoute}
                profile={profile}
                store={ledger.store}
                summary={ledger.summary}
                presets={ledger.presets}
                onOpenSimulateModal={() => setSimulateModalOpen(true)}
                onRefundTransaction={handleRefundTransaction}
                onMarkSettlementNow={handleTriggerSettlement}
                onCreatePaymentLink={handleCreatePaymentLink}
                onSimulatePayLink={handleSimulatePayLink}
                onCreateInvoice={handleCreateInvoice}
                onCreatePayout={handleCreatePayout}
                onUpdateProfile={handleUpdateProfile}
                onNavigateSidebar={(route) => {
                  setTopSection('payments');
                  setMoreRoute(null);
                  setSidebarRoute(route);
                }}
                onResetDemo={handleResetDemo}
                onLogout={handleLogout}
                onNotify={notify}
              />
            )
          ) : null}
        </main>
      </div>

      {ledger && (
        <SimulatePaymentModal
          open={simulateModalOpen}
          presets={ledger.presets.payments}
          submitting={mutating}
          onClose={() => setSimulateModalOpen(false)}
          onSubmit={handleCreateTransaction}
        />
      )}

      <SupportWidget onNotify={notify} />
      <Toast message={toastMessage} onDismiss={() => setToastMessage(null)} />
    </div>
  );
}
