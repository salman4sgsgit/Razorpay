import React, { useState } from 'react';
import { Headphones, X, CheckCircle2, ChevronRight } from 'lucide-react';

interface SupportWidgetProps {
  onNotify: (msg: string) => void;
}

export function SupportWidget({ onNotify }: SupportWidgetProps) {
  const [open, setOpen] = useState(false);
  const [subject, setSubject] = useState('');
  const [details, setDetails] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!subject.trim()) return;
    setSubmitted(true);
    onNotify('Simulated support ticket created (No external ticket sent)');
  };

  const resetForm = () => {
    setSubject('');
    setDetails('');
    setSubmitted(false);
  };

  return (
    <div className="fixed bottom-5 right-6 z-40">
      {open && (
        <div className="mb-3 w-[340px] max-w-[calc(100vw-3rem)] rounded-[12px] bg-white border border-[#E5E7EB] shadow-2xl overflow-hidden animate-rzp-in">
          <div className="bg-[#2C405E] text-white px-4 py-3.5 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Headphones className="w-4 h-4" />
              <span className="text-[14px] font-semibold">Help &amp; Support</span>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close help drawer"
              className="text-white/80 hover:text-white p-0.5 rounded"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="p-4 space-y-4 max-h-[420px] overflow-y-auto rzp-scroll">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#6B7280]">
                Quick Answers
              </p>
              <ul className="mt-2 space-y-1.5 text-[12.5px] text-[#374151]">
                <li className="flex items-start gap-1.5">
                  <ChevronRight className="w-3.5 h-3.5 text-[#2563EB] shrink-0 mt-0.5" />
                  <span>All payments and settlements here are 100% simulated in your browser.</span>
                </li>
                <li className="flex items-start gap-1.5">
                  <ChevronRight className="w-3.5 h-3.5 text-[#2563EB] shrink-0 mt-0.5" />
                  <span>Use the pulse icon in the top bar anytime to simulate a new payment.</span>
                </li>
                <li className="flex items-start gap-1.5">
                  <ChevronRight className="w-3.5 h-3.5 text-[#2563EB] shrink-0 mt-0.5" />
                  <span>Reset all demo records from Account &amp; Settings.</span>
                </li>
              </ul>
            </div>

            <div className="border-t border-[#E5E7EB] pt-3.5">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#6B7280]">
                Log Simulated Ticket
              </p>

              {submitted ? (
                <div className="mt-2.5 rounded-[8px] bg-[#ECFDF5] p-3 text-[12.5px] text-[#065F46] space-y-2">
                  <div className="flex items-center gap-2 font-semibold">
                    <CheckCircle2 className="w-4 h-4 text-[#059669]" />
                    <span>Test Ticket Logged</span>
                  </div>
                  <p>Subject: {subject}</p>
                  <button
                    type="button"
                    onClick={resetForm}
                    className="text-[#059669] font-semibold hover:underline"
                  >
                    Create another ticket
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-2.5 space-y-2.5">
                  <input
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="Issue subject"
                    className="w-full h-9 px-3 rounded-[6px] border border-[#D1D5DB] text-[12.5px] focus:outline-none focus:border-[#2563EB]"
                  />
                  <textarea
                    value={details}
                    onChange={(e) => setDetails(e.target.value)}
                    placeholder="Optional notes..."
                    rows={2}
                    className="w-full px-3 py-2 rounded-[6px] border border-[#D1D5DB] text-[12.5px] focus:outline-none focus:border-[#2563EB] resize-none"
                  />
                  <button
                    type="submit"
                    disabled={!subject.trim()}
                    className="w-full py-2 rounded-[6px] bg-[#2C405E] hover:bg-[#22324A] disabled:opacity-50 text-white text-[12.5px] font-semibold transition-colors"
                  >
                    Submit Test Ticket
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Exact floating pill matching Screenshot 3 */}
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="h-[44px] px-5 rounded-full bg-[#2C405E] hover:bg-[#22324A] text-white text-[13.5px] font-semibold shadow-[0_6px_18px_rgba(15,23,42,0.22)] inline-flex items-center gap-2 transition-all active:scale-[0.98]"
      >
        <Headphones className="w-[17px] h-[17px]" />
        <span>Help &amp; Support</span>
      </button>
    </div>
  );
}
