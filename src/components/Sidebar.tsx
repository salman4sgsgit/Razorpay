import {
  Home,
  ArrowLeftRight,
  Check,
  FileText,
  Link2,
  FileSpreadsheet,
  AtSign,
  Smartphone,
  Receipt,
  Tag,
  Percent,
  QrCode,
  RefreshCw,
  Building2,
  GitBranch,
  Gauge,
  Settings,
  X,
} from 'lucide-react';
import type { ComponentType } from 'react';
import type { SidebarRoute } from '../types';

export interface SidebarNavItem {
  id: SidebarRoute;
  label: string;
  icon: ComponentType<{ className?: string }>;
  group: 'Core' | 'Payment Products' | 'Settings';
  badge?: string;
}

export const SIDEBAR_CORE_ITEMS: SidebarNavItem[] = [
  { id: 'home', label: 'Home', icon: Home, group: 'Core' },
  { id: 'transactions', label: 'Transactions', icon: ArrowLeftRight, group: 'Core' },
  { id: 'settlements', label: 'Settlements', icon: Check, group: 'Core' },
  { id: 'reports', label: 'Reports', icon: FileText, group: 'Core' },
];

export const SIDEBAR_PRODUCT_ITEMS: SidebarNavItem[] = [
  { id: 'payment-links', label: 'Payment Links', icon: Link2, group: 'Payment Products', badge: 'New Update' },
  { id: 'payment-pages', label: 'Payment Pages', icon: FileSpreadsheet, group: 'Payment Products' },
  { id: 'razorpay-me', label: 'Razorpay.me Link', icon: AtSign, group: 'Payment Products' },
  { id: 'pos', label: 'POS', icon: Smartphone, group: 'Payment Products' },
  { id: 'invoices', label: 'Invoices', icon: Receipt, group: 'Payment Products' },
  { id: 'payment-button', label: 'Payment Button', icon: Tag, group: 'Payment Products' },
  { id: 'affordability', label: 'Affordability', icon: Percent, group: 'Payment Products' },
  { id: 'qr-codes', label: 'QR Codes', icon: QrCode, group: 'Payment Products' },
  { id: 'subscriptions', label: 'Subscriptions', icon: RefreshCw, group: 'Payment Products' },
  { id: 'smart-collect', label: 'Smart Collect', icon: Building2, group: 'Payment Products' },
  { id: 'route', label: 'Route', icon: GitBranch, group: 'Payment Products' },
  { id: 'optimizer', label: 'Optimizer', icon: Gauge, group: 'Payment Products' },
];

export const ALL_SIDEBAR_ITEMS: SidebarNavItem[] = [
  ...SIDEBAR_CORE_ITEMS,
  ...SIDEBAR_PRODUCT_ITEMS,
  { id: 'account-settings', label: 'Account & Settings', icon: Settings, group: 'Settings' },
];

interface SidebarProps {
  activeRoute: SidebarRoute;
  mobileOpen: boolean;
  onSelect: (route: SidebarRoute) => void;
  onCloseMobile: () => void;
}

export function Sidebar({ activeRoute, mobileOpen, onSelect, onCloseMobile }: SidebarProps) {
  const handleSelect = (route: SidebarRoute) => {
    onSelect(route);
    onCloseMobile();
  };

  const renderItem = (item: SidebarNavItem) => {
    const Icon = item.icon;
    const isActive = activeRoute === item.id;

    return (
      <button
        key={item.id}
        type="button"
        onClick={() => handleSelect(item.id)}
        className={`w-full h-[38px] px-3 rounded-[7px] flex items-center gap-2.5 text-left text-[13.5px] transition-colors whitespace-nowrap shrink-0 ${
          isActive
            ? 'bg-[#EAEDF0] text-[#111827] font-semibold'
            : 'text-[#374151] hover:bg-[#EFEFEF] font-medium'
        }`}
      >
        <Icon className={`w-[16px] h-[16px] shrink-0 ${isActive ? 'text-[#111827]' : 'text-[#4B5563]'}`} />
        <span className="truncate">{item.label}</span>
        {item.badge && (
          <span className="ml-1 px-1.5 py-0.5 rounded-[4px] bg-[#D9F2EA] text-[#0D7A5F] text-[10px] font-semibold leading-none whitespace-nowrap shrink-0">
            {item.badge}
          </span>
        )}
      </button>
    );
  };

  const sidebarContent = (
    <div className="w-[248px] h-full bg-[#F7F8FA] border-r border-[#E5E7EB] flex flex-col">
      {/* Mobile drawer close header */}
      <div className="lg:hidden flex items-center justify-between px-4 py-3 border-b border-[#E5E7EB]">
        <span className="text-[13px] font-bold text-[#111827]">Payments Menu</span>
        <button
          type="button"
          onClick={onCloseMobile}
          aria-label="Close sidebar"
          className="p-1 text-[#6B7280] hover:text-[#111827]"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Scrollable Navigation matching Screenshot 3 */}
      <nav className="flex-1 overflow-y-auto rzp-scroll px-2.5 py-3 space-y-0.5" aria-label="Payments sidebar">
        {SIDEBAR_CORE_ITEMS.map(renderItem)}

        <div className="pt-6 pb-2 px-3">
          <p className="text-[10.5px] font-semibold uppercase tracking-[0.06em] text-[#6B7280]">
            Payment Products
          </p>
        </div>

        <div className="space-y-0.5 pb-4">{SIDEBAR_PRODUCT_ITEMS.map(renderItem)}</div>
      </nav>

      {/* Pinned Bottom Account & Settings */}
      <div className="border-t border-[#E5E7EB] bg-[#F7F8FA] px-2.5 py-2.5 shrink-0">
        <button
          type="button"
          onClick={() => handleSelect('account-settings')}
          className={`w-full h-[38px] px-3 rounded-[7px] flex items-center gap-2.5 text-left text-[13.5px] transition-colors whitespace-nowrap ${
            activeRoute === 'account-settings'
              ? 'bg-[#EAEDF0] text-[#111827] font-semibold'
              : 'text-[#374151] hover:bg-[#EFEFEF] font-medium'
          }`}
        >
          <Settings
            className={`w-[16px] h-[16px] shrink-0 ${
              activeRoute === 'account-settings' ? 'text-[#111827]' : 'text-[#4B5563]'
            }`}
          />
          <span className="truncate">Account &amp; Settings</span>
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop persistent sidebar */}
      <aside className="hidden lg:block h-full shrink-0">{sidebarContent}</aside>

      {/* Mobile slide-over drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 lg:hidden flex">
          <div className="fixed inset-0 bg-black/40" onClick={onCloseMobile} />
          <aside className="relative z-10 h-full shadow-2xl">{sidebarContent}</aside>
        </div>
      )}
    </>
  );
}
