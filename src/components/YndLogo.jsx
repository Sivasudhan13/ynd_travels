import React from 'react';

export default function YndLogo({ variant = 'light', showSubtitle = true, className = '' }) {
  const isLightText = variant === 'light';

  return (
    <div className={`inline-flex items-center gap-3.5 ${className}`}>
      {/* Crest Emblem */}
      <div
        className={`relative flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${
          isLightText
            ? 'border-[#B69A68]/60 bg-[#173D59]/90 shadow-[0_6px_20px_rgba(23,61,89,0.45)]'
            : 'border-[#B69A68] bg-[#173D59] shadow-sm'
        }`}
      >
        <svg viewBox="0 0 40 40" className="h-7 w-7" fill="none" aria-hidden="true">
          <circle cx="20" cy="20" r="16.5" stroke="#B69A68" strokeWidth="1.25" strokeOpacity="0.85" />
          <path
            d="M9 24.5 C14.5 14, 25.5 14, 31 24.5"
            stroke="#B69A68"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
          <path
            d="M12.5 28 H27.5"
            stroke="#F5F0E3"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <circle cx="20" cy="14" r="1.8" fill="#F5F0E3" />
        </svg>
      </div>

      {/* Wordmark */}
      <div className="flex flex-col leading-none">
        <span
          className={`font-display text-xl sm:text-2xl font-bold tracking-[0.06em] ${
            isLightText ? 'text-white' : 'text-[#173D59]'
          }`}
        >
          YND <span className="text-[#B69A68]">TOURS &amp; TRAVELS</span>
        </span>
        {showSubtitle && (
          <span
            className={`mt-1 text-[10px] font-semibold uppercase tracking-[0.24em] ${
              isLightText ? 'text-[#F5F0E3]/75' : 'text-[#173D59]/70'
            }`}
          >
            Your Journey • Our Passion
          </span>
        )}
      </div>
    </div>
  );
}
