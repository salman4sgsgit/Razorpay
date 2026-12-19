import { CheckCircle2, X } from 'lucide-react';

interface ToastProps {
  message: string | null;
  onDismiss: () => void;
}

export function Toast({ message, onDismiss }: ToastProps) {
  if (!message) return null;

  return (
    <div
      className="fixed bottom-5 left-6 z-50 max-w-sm rounded-[8px] bg-[#0F172A] text-white shadow-xl border border-[#1E293B] px-4 py-3 flex items-center gap-3 animate-rzp-in"
      role="status"
      aria-live="polite"
    >
      <CheckCircle2 className="w-4 h-4 text-[#34D399] shrink-0" />
      <p className="text-[13px] font-medium leading-snug">{message}</p>
      <button
        type="button"
        onClick={onDismiss}
        aria-label="Dismiss notification"
        className="text-[#94A3B8] hover:text-white ml-1 shrink-0"
      >
        <X className="w-3.5 h-3.5" />
      </button>
    </div>
  );
}
