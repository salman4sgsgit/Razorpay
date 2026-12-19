import React, { useState, useRef, useEffect } from 'react';
import {
  Home,
  CreditCard,
  ChevronDown,
  Calendar,
  Search,
  Activity,
  Megaphone,
  Menu,
  LogOut,
  RotateCcw,
  Settings,
  PlusCircle,
  Sparkles,
  CheckCircle2,
  X,
} from 'lucide-react';
import { RazorpayLogo } from './RazorpayLogo';
import type { MoreRoute, SidebarRoute, TopNavSection, UserProfile } from '../types';

interface TopNavProps {
  activeSection: TopNavSection;
  activeMoreRoute: MoreRoute | null;
  profile: UserProfile;
  searchItems: { id: SidebarRoute; label: string; group: string }[];
  onSelectSection: (section: TopNavSection) => void;
  onSelectMoreRoute: (route: MoreRoute) => void;
  onNavigateSidebar: (route: SidebarRoute) => void;
  onOpenSimulateModal: () => void;
  onLogout: () => void;
  onResetDemo: () => void;
  onToggleMobileMenu: () => void;
}

function BankingCrossIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
      <path d="M5 3.5L15 16.5" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
      <path d="M14.5 3.5L9.5 10L5.5 16.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" opacity="0.7" />
    </svg>
  );
}

export function TopNav({
  activeSection,
  activeMoreRoute,
  profile,
  searchItems,
  onSelectSection,
  onSelectMoreRoute,
  onNavigateSidebar,
  onOpenSimulateModal,
  onLogout,
  onResetDemo,
  onToggleMobileMenu,
}: TopNavProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const [openMenu, setOpenMenu] = useState<null | 'more' | 'offer' | 'updates' | 'profile'>(null);

  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
        setSearchFocused(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  const filteredSearch = searchQuery.trim()
    ? searchItems.filter(
        (item) =>
          item.label.toLowerCase().includes(searchQuery.toLowerCase()) ||
          item.group.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : searchItems.slice(0, 6);

  return (
    <header
      ref={navRef}
      className="h-[56px] w-full bg-[#02050B] text-white border-b border-[#111827] flex items-center justify-between px-4 lg:px-5 shrink-0 z-30 relative select-none"
    >
      {/* Left Zone: Brand + Primary Nav Tabs */}
      <div className="flex items-center gap-3 lg:gap-7 h-full min-w-0">
        <button
          type="button"
          onClick={onToggleMobileMenu}
          aria-label="Toggle sidebar menu"
          className="lg:hidden p-1.5 rounded-[6px] text-[#CBD5E1] hover:bg-[#111827] hover:text-white"
        >
          <Menu className="w-5 h-5" />
        </button>

        <button
          type="button"
          onClick={() => {
            onSelectSection('payments');
            onNavigateSidebar('home');
          }}
          className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded px-1 -mx-1"
        >
          <RazorpayLogo variant="light" />
        </button>

        {/* Primary Horizontal Nav */}
        <nav className="hidden md:flex items-center gap-1 lg:gap-2 h-full ml-2 lg:ml-6">
          <button
            type="button"
            onClick={() => {
              onSelectSection('home');
              setOpenMenu(null);
            }}
            className={`relative h-full px-3 lg:px-3.5 inline-flex items-center gap-2 text-[13.5px] font-medium whitespace-nowrap shrink-0 transition-colors ${
              activeSection === 'home'
                ? 'text-white topnav-active-glow'
                : 'text-[#CBD5E1] hover:text-white'
            }`}
          >
            <Home className="w-4 h-4 opacity-85" />
            <span>Razorpay Home</span>
            {activeSection === 'home' && (
              <span className="absolute inset-x-0 bottom-0 h-[2px] bg-[#3B82F6]" />
            )}
          </button>

          <button
            type="button"
            onClick={() => {
              onSelectSection('payments');
              setOpenMenu(null);
            }}
            className={`relative h-full px-3 lg:px-4 inline-flex items-center gap-2 text-[13.5px] font-semibold whitespace-nowrap shrink-0 transition-colors ${
              activeSection === 'payments'
                ? 'text-white topnav-active-glow'
                : 'text-[#CBD5E1] hover:text-white'
            }`}
          >
            <CreditCard className="w-4 h-4" />
            <span>Payments</span>
            {activeSection === 'payments' && (
              <span className="absolute inset-x-0 bottom-0 h-[2px] bg-[#3B82F6]" />
            )}
          </button>

          <button
            type="button"
            onClick={() => {
              onSelectSection('banking');
              setOpenMenu(null);
            }}
            className={`relative h-full px-3 lg:px-3.5 inline-flex items-center gap-1.5 text-[13.5px] font-medium whitespace-nowrap shrink-0 transition-colors ${
              activeSection === 'banking'
                ? 'text-white topnav-active-glow'
                : 'text-[#CBD5E1] hover:text-white'
            }`}
          >
            <BankingCrossIcon className="w-4 h-4" />
            <span>Banking+</span>
            {activeSection === 'banking' && (
              <span className="absolute inset-x-0 bottom-0 h-[2px] bg-[#3B82F6]" />
            )}
          </button>

          <div className="relative h-full flex items-center">
            <button
              type="button"
              onClick={() => setOpenMenu((m) => (m === 'more' ? null : 'more'))}
              aria-expanded={openMenu === 'more'}
              className={`relative h-full px-3 inline-flex items-center gap-1 text-[13.5px] font-medium whitespace-nowrap shrink-0 transition-colors ${
                activeSection === 'more'
                  ? 'text-white topnav-active-glow'
                  : 'text-[#CBD5E1] hover:text-white'
              }`}
            >
              <span>More</span>
              <ChevronDown className={`w-3.5 h-3.5 transition-transform ${openMenu === 'more' ? 'rotate-180' : ''}`} />
              {activeSection === 'more' && (
                <span className="absolute inset-x-0 bottom-0 h-[2px] bg-[#3B82F6]" />
              )}
            </button>

            {openMenu === 'more' && (
              <div className="absolute top-[52px] left-0 w-56 rounded-[10px] bg-white text-[#111827] border border-[#E5E7EB] shadow-xl py-1.5 z-50 animate-rzp-in">
                {[
                  { id: 'payroll' as MoreRoute, title: 'Payroll', desc: 'Simulated salary runs' },
                  { id: 'magic-checkout' as MoreRoute, title: 'Magic Checkout', desc: '1-click cart preview' },
                  { id: 'rize' as MoreRoute, title: 'Rize', desc: 'Startup incorporation hub' },
                  { id: 'developer-controls' as MoreRoute, title: 'Developer Controls', desc: 'Test keys & webhooks' },
                ].map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      onSelectMoreRoute(item.id);
                      setOpenMenu(null);
                    }}
                    className={`w-full text-left px-3.5 py-2.5 hover:bg-[#F3F4F6] transition-colors ${
                      activeSection === 'more' && activeMoreRoute === item.id ? 'bg-[#EFF6FF]' : ''
                    }`}
                  >
                    <p className="text-[13px] font-semibold text-[#111827]">{item.title}</p>
                    <p className="text-[11.5px] text-[#6B7280]">{item.desc}</p>
                  </button>
                ))}
              </div>
            )}
          </div>
        </nav>
      </div>

      {/* Right Utility Zone matching Screenshot 3 */}
      <div className="flex items-center gap-2 lg:gap-2.5 shrink-0">
        {/* 89 Free* Days Button */}
        <div className="relative hidden sm:block">
          <button
            type="button"
            onClick={() => setOpenMenu((m) => (m === 'offer' ? null : 'offer'))}
            className="h-[34px] px-3 rounded-[6px] border border-[#303642] bg-[#161920] hover:bg-[#1F242E] text-[13px] font-medium text-[#E5E7EB] inline-flex items-center gap-2 whitespace-nowrap transition-colors"
          >
            <Calendar className="w-3.5 h-3.5 text-[#CBD5E1]" />
            <span className="tabular-nums">89 Free* Days</span>
          </button>

          {openMenu === 'offer' && (
            <div className="absolute right-0 top-[42px] w-72 rounded-[10px] bg-white text-[#111827] border border-[#E5E7EB] shadow-xl p-4 z-50 animate-rzp-in">
              <div className="flex items-center justify-between">
                <p className="text-[13.5px] font-bold text-[#0F172A]">Zero* Platform Fees Offer</p>
                <button
                  type="button"
                  onClick={() => setOpenMenu(null)}
                  className="text-[#6B7280] hover:text-[#111827]"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
              <p className="mt-2 text-[12.5px] text-[#4B5563] leading-relaxed">
                Simulated promotional counter showing <strong>89 days remaining</strong> on zero platform fees for test transactions in this demo account.
              </p>
              <button
                type="button"
                onClick={() => {
                  onOpenSimulateModal();
                  setOpenMenu(null);
                }}
                className="mt-3 w-full py-2 rounded-[6px] bg-[#2563EB] text-white text-[12.5px] font-semibold hover:bg-[#1D4ED8]"
              >
                Try a ₹0-Fee Test Payment
              </button>
            </div>
          )}
        </div>

        {/* Search Bar */}
        <div className="relative hidden xl:block w-[290px]">
          <Search className="w-4 h-4 text-[#8B94A5] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onFocus={() => setSearchFocused(true)}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search payment products, settings, and more"
            className="w-full h-[34px] pl-9 pr-3 rounded-[6px] bg-[#161920] border border-[#2C3340] text-[12.5px] text-[#E5E7EB] placeholder:text-[#7B8494] focus:outline-none focus:border-[#3B82F6] transition-colors"
          />

          {searchFocused && (
            <div className="absolute left-0 right-0 top-[42px] rounded-[10px] bg-white text-[#111827] border border-[#E5E7EB] shadow-xl py-2 z-50 animate-rzp-in">
              <p className="px-3.5 pb-1.5 text-[11px] font-semibold text-[#6B7280] uppercase tracking-wider">
                {searchQuery.trim() ? 'Matching Pages' : 'Quick Jump'}
              </p>
              {filteredSearch.length > 0 ? (
                filteredSearch.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      onSelectSection('payments');
                      onNavigateSidebar(item.id);
                      setSearchQuery('');
                      setSearchFocused(false);
                    }}
                    className="w-full text-left px-3.5 py-2 hover:bg-[#F3F4F6] flex items-center justify-between text-[13px]"
                  >
                    <span className="font-medium text-[#111827]">{item.label}</span>
                    <span className="text-[11px] text-[#6B7280]">{item.group}</span>
                  </button>
                ))
              ) : (
                <p className="px-3.5 py-3 text-[12.5px] text-[#6B7280]">No matches for “{searchQuery}”.</p>
              )}
            </div>
          )}
        </div>

        {/* Activity / Simulate Payment Quick Trigger */}
        <button
          type="button"
          onClick={onOpenSimulateModal}
          title="Simulate a test payment"
          aria-label="Simulate a test payment"
          className="w-[34px] h-[34px] rounded-[6px] bg-[#161920] hover:bg-[#232833] border border-[#2C3340] text-[#E5E7EB] inline-flex items-center justify-center transition-colors"
        >
          <Activity className="w-4 h-4" />
        </button>

        {/* Announcements Icon */}
        <div className="relative">
          <button
            type="button"
            onClick={() => setOpenMenu((m) => (m === 'updates' ? null : 'updates'))}
            aria-label="Announcements"
            className="w-[34px] h-[34px] rounded-[6px] bg-[#161920] hover:bg-[#232833] border border-[#2C3340] text-[#E5E7EB] inline-flex items-center justify-center transition-colors"
          >
            <Megaphone className="w-4 h-4" />
          </button>

          {openMenu === 'updates' && (
            <div className="absolute right-0 top-[42px] w-72 rounded-[10px] bg-white text-[#111827] border border-[#E5E7EB] shadow-xl p-4 z-50 animate-rzp-in">
              <div className="flex items-center gap-2 text-[13.5px] font-bold text-[#0F172A]">
                <Sparkles className="w-4 h-4 text-[#2563EB]" />
                <span>Sandbox Updates</span>
              </div>
              <ul className="mt-3 space-y-2.5 text-[12.5px] text-[#4B5563]">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#059669] shrink-0 mt-0.5" />
                  <span>All sidebar sections are live and ready for simulated testing.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#059669] shrink-0 mt-0.5" />
                  <span>Click the pulse icon or Simulate Payment button to add test transactions instantly.</span>
                </li>
              </ul>
            </div>
          )}
        </div>

        {/* Avatar / Profile Initials Square (`LD`) */}
        <div className="relative">
          <button
            type="button"
            onClick={() => setOpenMenu((m) => (m === 'profile' ? null : 'profile'))}
            aria-label="Account menu"
            className="w-[34px] h-[34px] rounded-[6px] bg-[#2D333F] hover:bg-[#3A4252] border border-[#3E4554] text-white text-[12px] font-bold inline-flex items-center justify-center transition-colors"
          >
            {profile.initials}
          </button>

          {openMenu === 'profile' && (
            <div className="absolute right-0 top-[42px] w-64 rounded-[10px] bg-white text-[#111827] border border-[#E5E7EB] shadow-xl py-2 z-50 animate-rzp-in">
              <div className="px-4 py-2.5 border-b border-[#F1F5F9]">
                <p className="text-[13.5px] font-bold text-[#0F172A] truncate">{profile.name}</p>
                <p className="text-[12px] text-[#6B7280] truncate">{profile.email}</p>
                <p className="mt-1 text-[11px] font-medium text-[#059669]">
                  Regular Kyc Updated · Verify Advanced.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  onOpenSimulateModal();
                  setOpenMenu(null);
                }}
                className="w-full px-4 py-2 text-left text-[13px] text-[#374151] hover:bg-[#F3F4F6] inline-flex items-center gap-2.5"
              >
                <PlusCircle className="w-4 h-4 text-[#2563EB]" />
                <span>Create Payment Link</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  onSelectSection('payments');
                  onNavigateSidebar('account-settings');
                  setOpenMenu(null);
                }}
                className="w-full px-4 py-2 text-left text-[13px] text-[#374151] hover:bg-[#F3F4F6] inline-flex items-center gap-2.5"
              >
                <Settings className="w-4 h-4 text-[#6B7280]" />
                <span>Account &amp; Settings</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  onResetDemo();
                  setOpenMenu(null);
                }}
                className="w-full px-4 py-2 text-left text-[13px] text-[#374151] hover:bg-[#F3F4F6] inline-flex items-center gap-2.5"
              >
                <RotateCcw className="w-4 h-4 text-[#6B7280]" />
                <span>Reset Demo Data</span>
              </button>
              <div className="mt-1 pt-1 border-t border-[#F1F5F9]">
                <button
                  type="button"
                  onClick={onLogout}
                  className="w-full px-4 py-2 text-left text-[13px] font-medium text-[#DC2626] hover:bg-[#FEF2F2] inline-flex items-center gap-2.5"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Log out</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
