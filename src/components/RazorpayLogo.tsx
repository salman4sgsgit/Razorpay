interface RazorpayMarkSvgProps {
  primaryColor?: string;
  secondaryColor?: string;
  className?: string;
  width?: number;
  height?: number;
}

/**
 * Exact vector trace of the uploaded Razorpay mark (public/assets/aistudio/image_bdceedf9.png)
 * Native colors: #3395FF (outer slash) and #072654 (inner wedge).
 */
export function RazorpayMarkSvg({
  primaryColor = '#3395FF',
  secondaryColor = '#072654',
  className = '',
  width = 20,
  height = 23,
}: RazorpayMarkSvgProps) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 240 276"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      <polygon
        fill={primaryColor}
        points="239.3,0.9 165.8,275 117.6,275 168.6,84.4 93.0,133.4 104.3,88.3"
      />
      <polygon
        fill={secondaryColor}
        points="21.7,196.3 143.3,117.3 101.2,275 0,275"
      />
    </svg>
  );
}

interface RazorpayLogoProps {
  variant?: 'dark' | 'light';
  className?: string;
}

export function RazorpayLogo({ variant = 'dark', className = '' }: RazorpayLogoProps) {
  const isLight = variant === 'light';
  const primaryColor = '#3395FF';
  const secondaryColor = isLight ? '#FFFFFF' : '#072654';
  const textColor = isLight ? 'text-white' : 'text-[#072654]';

  return (
    <span className={`inline-flex items-center gap-0.5 select-none whitespace-nowrap shrink-0 ${className}`}>
      <RazorpayMarkSvg
        primaryColor={primaryColor}
        secondaryColor={secondaryColor}
        width={19}
        height={22}
        className="-mr-0.5 translate-y-[0.5px]"
      />
      <span className={`font-extrabold italic tracking-tight text-[21px] leading-none ${textColor}`}>
        Razorpay
      </span>
    </span>
  );
}

export function RazorpayIconSquare({ className = '' }: { className?: string }) {
  return (
    <div
      className={`w-12 h-12 rounded-[10px] bg-gradient-to-br from-[#2B66F6] to-[#1D4ED8] flex items-center justify-center shadow-[0_6px_18px_rgba(37,99,235,0.28)] ${className}`}
      aria-hidden="true"
    >
      <RazorpayMarkSvg primaryColor="#FFFFFF" secondaryColor="#DBEAFE" width={24} height={27} />
    </div>
  );
}
