import { cn } from "@/lib/utils";

type Props = {
  className?: string;
  size?: number;
  showWordmark?: boolean;
  subtitle?: string;
};

export function BrandLogo({ className, size = 40, showWordmark = false, subtitle }: Props) {
  return (
    <div className={cn("flex items-center gap-3", className)}>
      <div
        className="relative shrink-0"
        style={{ width: size, height: size }}
        aria-hidden="true"
      >
        <svg viewBox="0 0 64 64" width={size} height={size} fill="none" xmlns="http://www.w3.org/2000/svg" className="drop-shadow-[0_0_12px_rgba(212,175,55,0.25)]">
          <defs>
            <linearGradient id="lg1" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#f6e7a8" />
              <stop offset="45%" stopColor="#d4af37" />
              <stop offset="100%" stopColor="#8f6a18" />
            </linearGradient>
            <linearGradient id="lg2" x1="0" y1="1" x2="1" y2="0">
              <stop offset="0%" stopColor="#38a36f" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#d4af37" stopOpacity="0.9" />
            </linearGradient>
            <radialGradient id="rg1" cx="50%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#1f6a4a" />
              <stop offset="100%" stopColor="#0b261c" />
            </radialGradient>
          </defs>
          <rect x="2" y="2" width="60" height="60" rx="18" fill="url(#rg1)" />
          <rect x="2.5" y="2.5" width="59" height="59" rx="17.5" stroke="url(#lg1)" strokeOpacity="0.45" />
          <g opacity="0.9">
            <path d="M32 10L36.2 18.5L45.5 14.5L41.5 23.8L50 28L41.5 32.2L45.5 41.5L36.2 37.5L32 46L27.8 37.5L18.5 41.5L22.5 32.2L14 28L22.5 23.8L18.5 14.5L27.8 18.5L32 10Z" stroke="url(#lg2)" strokeWidth="1.1" />
            <circle cx="32" cy="32" r="13.5" stroke="url(#lg1)" strokeWidth="1.2" />
            <circle cx="32" cy="32" r="10.5" stroke="url(#lg1)" strokeWidth="0.7" strokeOpacity="0.55" />
          </g>
          <text x="32" y="36.5" textAnchor="middle" fontSize="15" fontWeight="700" fill="url(#lg1)" fontFamily="Georgia, 'Times New Roman', serif">99</text>
          <circle cx="32" cy="32" r="1.2" fill="#f0d77a" opacity="0.9" />
          <path d="M32 6.5V9.5M32 54.5V57.5M6.5 32H9.5M54.5 32H57.5" stroke="#d4af37" strokeWidth="0.9" strokeLinecap="round" strokeOpacity="0.7" />
        </svg>
      </div>
      {showWordmark && (
        <div className="leading-tight">
          <div className="font-kufi text-base sm:text-lg font-semibold text-white">أسماء الله الحسنى</div>
          <div className="text-[10px] sm:text-xs text-brand-200/80 tracking-wide font-tajawal">{subtitle || "تدبّر • فهم • دليل"}</div>
        </div>
      )}
    </div>
  );
}
