import React, { useState } from 'react';
import { Eye, EyeOff, ArrowRight, X, CheckCircle2, ShieldAlert } from 'lucide-react';
import { RazorpayLogo, RazorpayIconSquare } from './RazorpayLogo';
import type { UserProfile } from '../types';
import { deriveProfileFromEmail } from '../data/mockData';

interface LoginScreenProps {
  onLoginSuccess: (profile: UserProfile) => void;
  onNotify: (message: string) => void;
}

const PRISM_BG_URL = '/src/assets/images/login_prism_bg_1797693670607.jpg';

function FourPointSparkle() {
  return (
    <svg width="16" height="16" viewBox="0 0 20 20" fill="none" aria-hidden="true" className="shrink-0 text-[#0F514E]">
      <path
        d="M10 1.5C10 6.8 13.2 10 18.5 10C13.2 10 10 13.2 10 18.5C10 13.2 6.8 10 1.5 10C6.8 10 10 6.8 10 1.5Z"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function GoogleGlyph() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"
        fill="#4285F4"
      />
      <path
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
        fill="#34A853"
      />
      <path
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
        fill="#FBBC05"
      />
      <path
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
        fill="#EA4335"
      />
    </svg>
  );
}

export function LoginScreen({ onLoginSuccess, onNotify }: LoginScreenProps) {
  const [step, setStep] = useState<'email' | 'password'>('email');
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [bgFailed, setBgFailed] = useState(false);
  const [activeModal, setActiveModal] = useState<
    null | 'forgot' | 'partner' | 'legal' | 'methods'
  >(null);
  const [resetSent, setResetSent] = useState(false);

  const displayEmail = identifier.trim() || 'lalithaaa1974@gmail.com';

  const handleContinue = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = identifier.trim();
    if (!trimmed) {
      setError('Please enter your email or phone number to continue.');
      return;
    }
    const looksValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
    const looksValidPhone = /^[+]?[0-9\s-]{8,15}$/.test(trimmed);
    if (!looksValidEmail && !looksValidPhone) {
      setError('Enter a valid email address or phone number.');
      return;
    }
    setError('');
    setStep('password');
  };

  const handlePasswordLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!password.trim()) {
      setError('Please enter your password to continue.');
      return;
    }
    setError('');
    const profile = deriveProfileFromEmail(displayEmail, 'password');
    onLoginSuccess(profile);
  };

  const handleGoogleSimulatedLogin = () => {
    const email = identifier.trim() || 'lalithaaa1974@gmail.com';
    const profile = deriveProfileFromEmail(email, 'google');
    onNotify('Signed in with Google account (Test Mode)');
    onLoginSuccess(profile);
  };

  const handleOtpSimulatedLogin = () => {
    const profile = deriveProfileFromEmail(displayEmail, 'otp');
    setActiveModal(null);
    onNotify('Verified via OTP (SMS sent)');
    onLoginSuccess(profile);
  };

  return (
    <div className="min-h-screen w-full flex flex-col lg:flex-row bg-white overflow-x-hidden">
      {/* Left Hero Panel — matches uploaded Screenshots 1 & 2 */}
      <div className="relative flex-1 min-h-[280px] lg:min-h-screen overflow-hidden flex flex-col justify-between p-8 lg:px-14 lg:py-11 bg-white">
        {/* Background iridescent prism artwork with resilient CSS fallback */}
        <div className="absolute inset-0 pointer-events-none select-none">
          {!bgFailed ? (
            <img
              src={PRISM_BG_URL}
              alt=""
              referrerPolicy="no-referrer"
              onError={() => setBgFailed(true)}
              className="w-full h-full object-cover object-center opacity-95 scale-105"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-white via-[#E0F2FE] to-[#DDD6FE]" />
          )}
          <div className="absolute inset-0 prism-strip-texture opacity-70" />
          <div className="absolute inset-0 prism-rays-overlay" />
          {/* Extra bright white haze near top-left so logo pops identically to reference */}
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 12% 14%, rgba(255,255,255,0.98) 0%, rgba(255,255,255,0.75) 26%, rgba(255,255,255,0) 60%)',
            }}
          />
          {/* Subtle cool diagonal highlights on bottom-right edge */}
          <div
            className="absolute inset-y-0 right-0 w-24"
            style={{
              background:
                'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.55) 100%)',
            }}
          />
        </div>

        {/* Top-left brand logo */}
        <div className="relative z-10 flex items-center justify-between">
          <RazorpayLogo variant="dark" />
        </div>

        {/* Bottom-left hero copy */}
        <div className="relative z-10 max-w-2xl pb-2 lg:pb-6">
          <h1 className="text-[28px] sm:text-[32px] lg:text-[36px] font-semibold tracking-[-0.02em] leading-[1.22] text-[#144845]">
            Join 8 Million Businesses that Trust Razorpay to Supercharge their Business
          </h1>

          <div className="mt-6 flex flex-wrap items-center gap-x-7 gap-y-3 text-[15px] font-medium text-[#123D3B]">
            <span className="inline-flex items-center gap-2 whitespace-nowrap">
              <FourPointSparkle />
              100+ Payment Methods
            </span>
            <span className="inline-flex items-center gap-2 whitespace-nowrap">
              <FourPointSparkle />
              Easy Integration
            </span>
            <span className="inline-flex items-center gap-2 whitespace-nowrap">
              <FourPointSparkle />
              Powerful Dashboard
            </span>
          </div>
        </div>
      </div>

      {/* Right Auth Panel — exact white split column */}
      <div className="relative w-full lg:w-[465px] xl:w-[492px] shrink-0 bg-white lg:border-l lg:border-[#F1F5F9] flex flex-col justify-between px-8 sm:px-12 py-10 lg:py-16 min-h-[540px] lg:min-h-screen overflow-hidden">
        {/* Top-right diagonal corner ribbon (shown on Step 1 matching Screenshot 1) */}
        {step === 'email' && (
          <div className="absolute top-0 right-0 w-[230px] h-[150px] overflow-hidden pointer-events-none select-none">
            <div
              className="absolute top-[28px] -right-[56px] w-[280px] py-2 text-center shadow-[0_1px_6px_rgba(38,66,124,0.08)]"
              style={{
                transform: 'rotate(29deg)',
                background:
                  'linear-gradient(90deg, rgba(226,232,248,0.88) 0%, rgba(213,225,252,0.95) 50%, rgba(235,229,249,0.88) 100%)',
              }}
            >
              <span className="text-[13.5px] font-bold tracking-[-0.01em] text-[#26427C]">
                0%* Platform Fees
              </span>
            </div>
          </div>
        )}

        {/* Main form container */}
        <div className="w-full max-w-[356px] mx-auto flex-1 flex flex-col">
          {step === 'email' ? (
            <div key="email-step" className="animate-rzp-in flex-1 flex flex-col justify-between pt-2 lg:pt-8">
              <div>
                <RazorpayIconSquare />

                <p className="mt-6 text-[13.5px] text-[#6B7280] font-normal">
                  Welcome to <strong className="font-semibold text-[#4B5563]">Razorpay</strong>
                </p>

                <h2 className="mt-2.5 text-[26px] sm:text-[28px] font-bold tracking-[-0.025em] leading-[1.2] text-[#0F172A]">
                  Get started with your email or phone number
                </h2>

                <form onSubmit={handleContinue} className="mt-7 space-y-4" noValidate>
                  <div>
                    <label htmlFor="rzp-identifier" className="sr-only">
                      Email or phone number
                    </label>
                    <input
                      id="rzp-identifier"
                      type="text"
                      value={identifier}
                      onChange={(e) => {
                        setIdentifier(e.target.value);
                        if (error) setError('');
                      }}
                      placeholder="Enter your email or phone number"
                      autoFocus
                      className="rzp-input w-full h-[46px] px-3.5 rounded-[6px] border border-[#3068F6] bg-white text-[14px] text-[#111827] placeholder:text-[#9CA3AF] transition-shadow"
                    />
                    {error && (
                      <p className="mt-1.5 text-[12px] text-[#DC2626] font-medium" role="alert">
                        {error}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="w-full h-[44px] rounded-[6px] text-[14px] font-semibold text-white transition-all active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#2563EB]"
                    style={{
                      background: 'linear-gradient(90deg, #3266F7 0%, #1C54EC 100%)',
                    }}
                  >
                    Continue
                  </button>
                </form>

                {/* Or divider */}
                <div className="my-5 flex items-center gap-3">
                  <div className="h-px flex-1 bg-[#E5E7EB]" />
                  <span className="text-[12px] text-[#6B7280]">or</span>
                  <div className="h-px flex-1 bg-[#E5E7EB]" />
                </div>

                {/* Continue with Google button */}
                <button
                  type="button"
                  onClick={handleGoogleSimulatedLogin}
                  className="w-full h-[44px] rounded-[6px] border border-[#E5E7EB] bg-white hover:bg-[#F9FAFB] text-[14px] font-medium text-[#1F2937] inline-flex items-center justify-center gap-2.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#3068F6]"
                >
                  <GoogleGlyph />
                  <span>Continue with Google</span>
                </button>
              </div>

              {/* Bottom Legal & Partner Card */}
              <div className="pt-10 lg:pt-14">
                <p className="text-[11.5px] leading-[1.6] text-[#6B7280]">
                  By continuing you agree to our{' '}
                  <button
                    type="button"
                    onClick={() => setActiveModal('legal')}
                    className="text-[#2563EB] hover:underline font-medium"
                  >
                    privacy policy
                  </button>{' '}
                  &amp;{' '}
                  <button
                    type="button"
                    onClick={() => setActiveModal('legal')}
                    className="text-[#2563EB] hover:underline font-medium"
                  >
                    terms of use
                  </button>
                  .<br />
                  *Limited period offer,{' '}
                  <button
                    type="button"
                    onClick={() => setActiveModal('legal')}
                    className="text-[#2563EB] hover:underline font-medium"
                  >
                    terms and conditions
                  </button>{' '}
                  apply.
                </p>

                <div className="mt-4 rounded-[8px] bg-[#F5F6F8] px-4 py-3.5">
                  <p className="text-[12.5px] font-medium text-[#1F2937]">
                    Helping Clients with Razorpay Solutions?
                  </p>
                  <button
                    type="button"
                    onClick={() => setActiveModal('partner')}
                    className="mt-1 inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#2563EB] hover:text-[#1D4ED8] transition-colors"
                  >
                    <span>Become Razorpay Partner</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ) : (
            /* Step 2 — Password Screen matching Screenshot 2 */
            <form
              key="password-step"
              onSubmit={handlePasswordLogin}
              className="animate-rzp-in flex-1 flex flex-col justify-between pt-2 lg:pt-8"
              noValidate
            >
              <div>
                <RazorpayIconSquare />

                <h2 className="mt-6 text-[26px] sm:text-[28px] font-bold tracking-[-0.025em] leading-[1.2] text-[#0F172A]">
                  Welcome back. Enter your password to login
                </h2>

                <div className="mt-3.5 flex flex-wrap items-center gap-2 text-[13.5px]">
                  <span className="text-[#374151] font-medium truncate max-w-[260px]">
                    {displayEmail}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setStep('email');
                      setError('');
                    }}
                    className="text-[#2563EB] hover:underline font-medium text-[12.5px]"
                  >
                    Change
                  </button>
                </div>

                <div className="mt-5">
                  <label htmlFor="rzp-password" className="sr-only">
                    Password
                  </label>
                  <div className="relative">
                    <input
                      id="rzp-password"
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => {
                        setPassword(e.target.value);
                        if (error) setError('');
                      }}
                      placeholder="Enter password"
                      autoFocus
                      className="rzp-input w-full h-[46px] pl-3.5 pr-11 rounded-[6px] border border-[#3068F6] bg-white text-[14px] text-[#111827] placeholder:text-[#9CA3AF] transition-shadow"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-[#4B5563] hover:text-[#111827] p-1"
                    >
                      {showPassword ? <EyeOff className="w-[18px] h-[18px]" /> : <Eye className="w-[18px] h-[18px]" />}
                    </button>
                  </div>

                  {error && (
                    <p className="mt-1.5 text-[12px] text-[#DC2626] font-medium" role="alert">
                      {error}
                    </p>
                  )}

                  <div className="mt-2.5 flex justify-end">
                    <button
                      type="button"
                      onClick={() => {
                        setResetSent(false);
                        setActiveModal('forgot');
                      }}
                      className="text-[12px] font-medium text-[#2563EB] hover:underline"
                    >
                      Forgot Password
                    </button>
                  </div>
                </div>
              </div>

              {/* Lower CTA anchored nicely like Screenshot 2 */}
              <div className="pt-20 lg:pt-36">
                <button
                  type="submit"
                  disabled={!password.trim()}
                  className={`w-full h-[44px] rounded-[6px] text-[14px] font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#2563EB] ${
                    password.trim()
                      ? 'bg-gradient-to-r from-[#3266F7] to-[#1C54EC] text-white hover:brightness-105 active:scale-[0.99]'
                      : 'bg-[#EAEEFC] text-[#B7C7F7] cursor-not-allowed'
                  }`}
                >
                  Login
                </button>

                <p className="mt-4 text-center text-[12.5px] text-[#6B7280]">
                  Want to change your login mode?{' '}
                  <button
                    type="button"
                    onClick={() => setActiveModal('methods')}
                    className="text-[#2563EB] hover:underline font-medium"
                  >
                    Use another method
                  </button>
                </p>
              </div>
            </form>
          )}
        </div>
      </div>

      {/* Utility Modals */}
      {activeModal && (
        <div
          className="fixed inset-0 z-50 bg-black/40 backdrop-blur-[1px] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setActiveModal(null)}
        >
          <div
            className="w-full max-w-[420px] rounded-[12px] bg-white border border-[#E5E7EB] shadow-xl p-6 animate-rzp-in"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <h3 className="text-[17px] font-bold text-[#0F172A]">
                {activeModal === 'forgot' && 'Reset Password '}
                {activeModal === 'partner' && 'Razorpay Partner Program'}
                {activeModal === 'legal' && ' Environment Notice'}
                {activeModal === 'methods' && 'Choose Login Method'}
              </h3>
              <button
                type="button"
                onClick={() => setActiveModal(null)}
                className="text-[#6B7280] hover:text-[#111827] p-1 -m-1 rounded"
                aria-label="Close modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {activeModal === 'forgot' && (
              <div className="mt-4">
                {resetSent ? (
                  <div className="flex items-start gap-3 rounded-[8px] bg-[#ECFDF5] p-3.5 text-[13px] text-[#065F46]">
                    <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5 text-[#059669]" />
                    <p>
                      A  password reset confirmation was recorded for{' '}
                      <strong>{displayEmail}</strong>. In test mode, you can enter any password to log in.
                    </p>
                  </div>
                ) : (
                  <p className="text-[13.5px] leading-relaxed text-[#4B5563]">
                    This is a login sandbox with external emails sent. Click below to
                     sending a reset link to <strong>{displayEmail}</strong>.
                  </p>
                )}
                <div className="mt-5 flex justify-end gap-2.5">
                  <button
                    type="button"
                    onClick={() => setActiveModal(null)}
                    className="px-4 py-2 rounded-[6px] border border-[#E5E7EB] text-[13px] font-medium text-[#374151] hover:bg-[#F9FAFB]"
                  >
                    Close
                  </button>
                  {!resetSent && (
                    <button
                      type="button"
                      onClick={() => setResetSent(true)}
                      className="px-4 py-2 rounded-[6px] bg-[#2563EB] text-[13px] font-semibold text-white hover:bg-[#1D4ED8]"
                    >
                       Reset Link
                    </button>
                  )}
                </div>
              </div>
            )}

            {activeModal === 'partner' && (
              <div className="mt-4 space-y-3 text-[13.5px] text-[#4B5563] leading-relaxed">
                <p>
                  Manage client merchants,  onboarding workflows, and explore dashboard tools in
                  this sandboxed Razorpay clone.
                </p>
                <p className="text-[12.5px] text-[#6B7280]">
                  No real payments, bank accounts, or KYC documents are processed.
                </p>
                <div className="pt-2 flex justify-end">
                  <button
                    type="button"
                    onClick={() => setActiveModal(null)}
                    className="px-4 py-2 rounded-[6px] bg-[#2563EB] text-[13px] font-semibold text-white hover:bg-[#1D4ED8]"
                  >
                    Got it
                  </button>
                </div>
              </div>
            )}

            {activeModal === 'legal' && (
              <div className="mt-4 space-y-3 text-[13.5px] text-[#4B5563] leading-relaxed">
                <div className="flex items-start gap-2.5 rounded-[8px] bg-[#FEF3C7] p-3 text-[#92400E] text-[13px]">
                  <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" />
                  <p>
                    This web application is strictly a  Razorpay interface.
                     Real money or credentials are transmitted.
                  </p>
                </div>
                <p className="text-[12.5px] text-[#6B7280]">
                  All login states and transactions are stored locally inside your browser
                  and can be reset at any time from Account &amp; Settings.
                </p>
                <div className="pt-2 flex justify-end">
                  <button
                    type="button"
                    onClick={() => setActiveModal(null)}
                    className="px-4 py-2 rounded-[6px] bg-[#0F172A] text-[13px] font-semibold text-white hover:bg-[#1E293B]"
                  >
                    Understood
                  </button>
                </div>
              </div>
            )}

            {activeModal === 'methods' && (
              <div className="mt-4 space-y-2.5">
                <button
                  type="button"
                  onClick={handleOtpSimulatedLogin}
                  className="w-full text-left px-4 py-3 rounded-[8px] border border-[#E5E7EB] hover:border-[#2563EB] hover:bg-[#F8FAFF] transition-colors"
                >
                  <p className="text-[13.5px] font-semibold text-[#111827]">Continue with  OTP</p>
                  <p className="text-[12px] text-[#6B7280]">Instant sandbox login for {displayEmail}</p>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setActiveModal(null);
                    handleGoogleSimulatedLogin();
                  }}
                  className="w-full text-left px-4 py-3 rounded-[8px] border border-[#E5E7EB] hover:border-[#2563EB] hover:bg-[#F8FAFF] transition-colors flex items-center gap-3"
                >
                  <GoogleGlyph />
                  <div>
                    <p className="text-[13.5px] font-semibold text-[#111827]">Continue with Google</p>
                    <p className="text-[12px] text-[#6B7280]">One-click  OAuth login</p>
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setActiveModal(null);
                    setStep('email');
                  }}
                  className="w-full text-left px-4 py-3 rounded-[8px] border border-[#E5E7EB] hover:bg-[#F9FAFB] transition-colors"
                >
                  <p className="text-[13.5px] font-semibold text-[#111827]">Use another email or phone</p>
                  <p className="text-[12px] text-[#6B7280]">Return to the first login screen</p>
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
