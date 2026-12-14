import React from 'react';

export const HeyGenPrismLogo: React.FC<{ className?: string }> = ({ className = 'w-7 h-7' }) => (
  <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
    <defs>
      <linearGradient id="hg-p1" x1="4" y1="4" x2="22" y2="22" gradientUnits="userSpaceOnUse">
        <stop stopColor="#34d399" />
        <stop offset="1" stopColor="#00c4ff" />
      </linearGradient>
      <linearGradient id="hg-p2" x1="18" y1="4" x2="32" y2="20" gradientUnits="userSpaceOnUse">
        <stop stopColor="#a78bfa" />
        <stop offset="1" stopColor="#ec4899" />
      </linearGradient>
      <linearGradient id="hg-p3" x1="6" y1="18" x2="20" y2="32" gradientUnits="userSpaceOnUse">
        <stop stopColor="#f472b6" />
        <stop offset="1" stopColor="#a855f7" />
      </linearGradient>
      <linearGradient id="hg-p4" x1="18" y1="18" x2="32" y2="32" gradientUnits="userSpaceOnUse">
        <stop stopColor="#00c4ff" />
        <stop offset="1" stopColor="#2dd4bf" />
      </linearGradient>
    </defs>
    <path d="M17 4.5C17.6 3.8 18.4 3.8 19 4.5L24.5 11.5C25 12.2 24.7 13.2 23.8 13.5L18.5 15.4C18.2 15.5 17.8 15.5 17.5 15.4L12.2 13.5C11.3 13.2 11 12.2 11.5 11.5L17 4.5Z" fill="url(#hg-p2)" />
    <path d="M4.5 17C3.8 17.6 3.8 18.4 4.5 19L11.5 24.5C12.2 25 13.2 24.7 13.5 23.8L15.4 18.5C15.5 18.2 15.5 17.8 15.4 17.5L13.5 12.2C13.2 11.3 12.2 11 11.5 11.5L4.5 17Z" fill="url(#hg-p3)" />
    <path d="M31.5 17C32.2 17.6 32.2 18.4 31.5 19L24.5 24.5C23.8 25 22.8 24.7 22.5 23.8L20.6 18.5C20.5 18.2 20.5 17.8 20.6 17.5L22.5 12.2C22.8 11.3 23.8 11 24.5 11.5L31.5 17Z" fill="url(#hg-p4)" />
    <path d="M17 31.5C17.6 32.2 18.4 32.2 19 31.5L24.5 24.5C25 23.8 24.7 22.8 23.8 22.5L18.5 20.6C18.2 20.5 17.8 20.5 17.5 20.6L12.2 22.5C11.3 22.8 11 23.8 11.5 24.5L17 31.5Z" fill="url(#hg-p1)" />
  </svg>
);

export const OrbyMascotIcon: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
    <rect x="2" y="3" width="22" height="21" rx="8" fill="#00c4ff" />
    <rect x="6" y="7.5" width="14" height="10" rx="5" fill="#ffffff" />
    <circle cx="10.5" cy="12.5" r="1.6" fill="#0284c7" />
    <circle cx="15.5" cy="12.5" r="1.6" fill="#0284c7" />
    <circle cx="22.5" cy="21.5" r="3.2" fill="#10b981" stroke="#ffffff" strokeWidth="1.5" />
  </svg>
);

export const PremiumDiamondIcon: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
    <path d="M5.5 3.5H14.5L18 8L10 17L2 8L5.5 3.5Z" fill="#ffaa00" />
    <path d="M5.5 3.5L8 8L10 17L2 8L5.5 3.5Z" fill="#fb923c" />
    <path d="M14.5 3.5L12 8H8L5.5 3.5H14.5Z" fill="#fde047" />
  </svg>
);

export const EmptyBoxIllustration: React.FC<{ className?: string }> = ({ className = 'w-24 h-20' }) => (
  <svg viewBox="0 0 120 96" fill="none" className={className} aria-hidden="true">
    <ellipse cx="60" cy="82" rx="38" ry="6" fill="#e0f2fe" />
    <path d="M28 38L40 24H80L92 38H28Z" fill="#38bdf8" />
    <rect x="28" y="38" width="64" height="38" rx="6" fill="#bae6fd" />
    <path d="M24 42C24 39.8 25.8 38 28 38H92C94.2 38 96 39.8 96 42L90 72C89.4 74.8 87 76.8 84.1 76.8H35.9C33 76.8 30.6 74.8 30 72L24 42Z" fill="#7dd3fc" fillOpacity="0.55" />
    <rect x="64" y="58" width="16" height="3.5" rx="1.75" fill="#0284c7" />
    <circle cx="24" cy="30" r="2.2" fill="#00c4ff" />
    <circle cx="96" cy="34" r="2.5" fill="#00c4ff" />
  </svg>
);
