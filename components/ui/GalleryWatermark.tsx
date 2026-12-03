import React from 'react';

/**
 * Filigrane de galerie : affiché quand il n'y a aucune photo (empty)
 * ou pendant le chargement d'une page / d'un filtre (loading).
 */
export default function GalleryWatermark({
  variant,
  title,
  description,
  action,
  tiles = 8,
}: {
  variant: 'empty' | 'loading';
  title?: string;
  description?: string;
  action?: React.ReactNode;
  tiles?: number;
}) {
  if (variant === 'loading') {
    return (
      <div className="relative" aria-busy="true" aria-live="polite">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
          {Array.from({ length: tiles }).map((_, i) => (
            <div
              key={i}
              className="gw-shimmer rounded-2xl bg-slate-100"
              style={{ aspectRatio: i % 3 === 0 ? '4 / 5' : '1 / 1', animationDelay: `${i * 90}ms` }}
            />
          ))}
        </div>
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.svg" alt="" className="w-40 md:w-52 opacity-[0.09] grayscale gw-breathe" />
          <p className="mt-4 text-sm font-semibold text-slate-600 bg-white/85 rounded-full px-4 py-1.5 shadow-[0_2px_10px_rgba(15,23,42,0.08)]">
            {title ?? 'Chargement des photos…'}
          </p>
        </div>
        <style>{`
          .gw-shimmer { background-image: linear-gradient(100deg, #f1f5f9 30%, #e8edf3 50%, #f1f5f9 70%); background-size: 300% 100%; animation: gwShimmer 1.4s ease-in-out infinite; }
          .gw-breathe { animation: gwBreathe 2.4s ease-in-out infinite; }
          @keyframes gwShimmer { from { background-position: 100% 0; } to { background-position: 0 0; } }
          @keyframes gwBreathe { 0%,100% { opacity: .07; } 50% { opacity: .13; } }
          @media (prefers-reduced-motion: reduce) { .gw-shimmer, .gw-breathe { animation: none; } }
        `}</style>
      </div>
    );
  }

  return (
    <div className="relative overflow-hidden rounded-3xl border border-slate-200/80 bg-[#fbfaf7] px-6 py-16 md:py-24 text-center">
      {/* Logo en filigrane */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/logo.svg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none select-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] max-w-[110%] opacity-[0.05] grayscale"
      />
      {/* Trame discrète */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 [background-image:radial-gradient(rgba(22,77,134,0.07)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]"
      />

      <div className="relative">
        <svg viewBox="0 0 160 120" className="w-40 h-auto mx-auto mb-6" aria-hidden="true">
          <g fill="none" strokeLinecap="round" strokeLinejoin="round">
            <rect x="22" y="22" width="78" height="62" rx="6" transform="rotate(-9 61 53)" fill="#fff" stroke="#c9d6e4" strokeWidth="2" />
            <rect x="58" y="26" width="78" height="62" rx="6" transform="rotate(8 97 57)" fill="#fff" stroke="#c9d6e4" strokeWidth="2" />
            <rect x="38" y="34" width="84" height="66" rx="7" fill="#fff" stroke="#164D86" strokeWidth="2.5" />
            <circle cx="102" cy="52" r="6" fill="#F5C22A" stroke="none" />
            <path d="M44 92 L66 66 L80 80 L92 70 L116 92" stroke="#164D86" strokeWidth="2.5" />
          </g>
        </svg>
        <p className="text-lg md:text-xl font-semibold text-[#0f1e38] text-balance">
          {title ?? 'Aucune photo pour le moment'}
        </p>
        {description && (
          <p className="mt-2 text-sm text-slate-600 max-w-[48ch] mx-auto text-pretty">{description}</p>
        )}
        {action && <div className="mt-6 flex justify-center">{action}</div>}
      </div>
    </div>
  );
}
