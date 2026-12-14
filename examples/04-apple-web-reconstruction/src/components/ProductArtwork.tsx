import React from 'react';

export const AppleLogoSvg: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 17 20" fill="currentColor" className={className} aria-hidden="true">
    <path d="M13.54 10.56c-.02-2.16 1.76-3.2 1.84-3.25-1-1.47-2.56-1.67-3.12-1.7-1.33-.13-2.59.78-3.26.78-.68 0-1.72-.76-2.82-.74-1.45.02-2.79.84-3.54 2.14-1.51 2.61-.39 6.48 1.08 8.6.72 1.04 1.58 2.21 2.71 2.17 1.09-.04 1.5-.7 2.81-.7 1.32 0 1.69.7 2.84.68 1.17-.02 1.92-1.06 2.63-2.1.83-1.21 1.17-2.38 1.19-2.44-.03-.01-2.34-.9-2.36-3.44zM11.38 4.21c.6-.73 1-1.74.89-2.75-.86.04-1.91.57-2.53 1.3-.55.64-1.04 1.67-.91 2.65.97.08 1.95-.48 2.55-1.2z" />
  </svg>
);

export const IphoneHeroArt: React.FC = () => (
  <svg
    viewBox="170 8 470 360"
    className="mx-auto w-full max-w-[540px] herolarge:max-w-[610px] h-auto max-h-[390px] select-none"
    role="img"
    aria-label="Burgundy iPhone 18 Pro Max and unfolded Star White iPhone Duo"
  >
    <defs>
      <linearGradient id="burgundyBody" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#6b2839" />
        <stop offset="50%" stopColor="#4c1927" />
        <stop offset="100%" stopColor="#35101a" />
      </linearGradient>
      <linearGradient id="duoScreenR" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#dbeafe" />
        <stop offset="55%" stopColor="#e0f2fe" />
        <stop offset="100%" stopColor="#dcfce7" />
      </linearGradient>
      <linearGradient id="duoScreenL" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#93c5fd" />
        <stop offset="65%" stopColor="#cbd5e1" />
        <stop offset="100%" stopColor="#475569" />
      </linearGradient>
      <filter id="softDrop" x="-10%" y="-10%" width="120%" height="125%">
        <feDropShadow dx="0" dy="14" stdDeviation="12" floodColor="#000000" floodOpacity="0.18" />
      </filter>
    </defs>

    {/* Standing Burgundy iPhone 18 Pro Max (left rear) */}
    <g filter="url(#softDrop)">
      <rect x="215" y="18" width="154" height="332" rx="30" fill="url(#burgundyBody)" stroke="#8c3f52" strokeWidth="3" />
      <rect x="228" y="30" width="84" height="84" rx="22" fill="#3f1320" stroke="#702b3d" strokeWidth="2" />
      <circle cx="249" cy="52" r="14" fill="#111827" stroke="#7c3648" strokeWidth="2.5" />
      <circle cx="249" cy="91" r="14" fill="#111827" stroke="#7c3648" strokeWidth="2.5" />
      <circle cx="284" cy="72" r="14" fill="#111827" stroke="#7c3648" strokeWidth="2.5" />
      <circle cx="340" cy="48" r="6" fill="#fef3c7" />
      <circle cx="340" cy="92" r="5" fill="#1f2937" />
    </g>

    {/* Unfolded Star White iPhone Duo (center-right foreground) */}
    <g filter="url(#softDrop)">
      {/* Outer Titanium Frame */}
      <rect x="284" y="88" width="320" height="262" rx="28" fill="#1f2937" stroke="#d1d5db" strokeWidth="4" />
      {/* Left Foldable Wing */}
      <rect x="294" y="98" width="148" height="242" rx="18" fill="url(#duoScreenL)" />
      {/* Featured Photo Widget on Left Wing */}
      <rect x="308" y="116" width="120" height="206" rx="16" fill="#1e293b" opacity="0.82" />
      <circle cx="368" cy="196" r="36" fill="#e2b49a" />
      <path d="M332 322 C336 260, 400 260, 404 322 Z" fill="#f472b6" />
      <text x="318" y="306" fontFamily="Inter, sans-serif" fontSize="9" fontWeight="700" fill="#ffffff">
        On This Day
      </text>

      {/* Right Foldable Wing (Home Screen Widgets & App Grid) */}
      <rect x="444" y="98" width="150" height="242" rx="18" fill="url(#duoScreenR)" />
      {/* Center Hinge Subtle Crease */}
      <line x1="443" y1="96" x2="443" y2="342" stroke="#94a3b8" strokeWidth="1.5" strokeOpacity="0.45" />

      {/* Weather Widget (54°) */}
      <rect x="456" y="116" width="58" height="58" rx="13" fill="#2563eb" />
      <text x="464" y="132" fontFamily="Inter, sans-serif" fontSize="7" fill="#bfdbfe">
        San Francisco
      </text>
      <text x="464" y="152" fontFamily="Inter, sans-serif" fontSize="18" fontWeight="700" fill="#ffffff">
        54°
      </text>

      {/* Maps Widget */}
      <rect x="522" y="116" width="58" height="58" rx="13" fill="#bbf7d0" />
      <path d="M522 152 Q550 132 580 146" stroke="#3b82f6" strokeWidth="4" fill="none" />
      <circle cx="556" cy="140" r="6" fill="#16a34a" />

      {/* App Icons 4x4 Grid */}
      {[0, 1, 2, 3].map((row) =>
        [0, 1, 2, 3].map((col) => {
          const palette = ['#22c55e', '#ffffff', '#38bdf8', '#f59e0b', '#111827', '#ef4444', '#2563eb', '#ec4899'];
          const fill = palette[(row * 4 + col) % palette.length];
          return (
            <rect
              key={`${row}-${col}`}
              x={458 + col * 32}
              y={188 + row * 32}
              width="22"
              height="22"
              rx="6"
              fill={fill}
            />
          );
        })
      )}
    </g>
  </svg>
);

export const HolidayGiftBowArt: React.FC<{ sizeClass?: string }> = ({
  sizeClass = 'w-full max-w-[560px] h-auto max-h-[330px]',
}) => (
  <svg
    viewBox="0 0 680 340"
    className={`mx-auto ${sizeClass} select-none`}
    role="img"
    aria-label="Apple Holiday gift-wrapped emblem and colorful product mosaic"
  >
    <defs>
      <linearGradient id="holL" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#9f1239" />
        <stop offset="100%" stopColor="#4c0519" />
      </linearGradient>
      <linearGradient id="holR" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#ec4899" />
        <stop offset="100%" stopColor="#be185d" />
      </linearGradient>
    </defs>

    {/* Left & Right Decorative Holiday Hardware Tiles */}
    <rect x="28" y="44" width="164" height="252" rx="28" fill="#fdf2f8" opacity="0.12" />
    <rect x="46" y="72" width="128" height="196" rx="24" fill="#be185d" opacity="0.55" />
    <circle cx="110" cy="145" r="38" fill="#fbcfe8" opacity="0.25" />

    <rect x="488" y="44" width="164" height="252" rx="28" fill="#fdf2f8" opacity="0.12" />
    <rect x="506" y="72" width="128" height="196" rx="24" fill="#fb7185" opacity="0.45" />
    <rect x="526" y="96" width="88" height="148" rx="16" fill="#fff1f2" opacity="0.25" />

    {/* Center Gift-Wrapped Apple Emblem */}
    <g transform="translate(245, 36)">
      {/* Leaf */}
      <path d="M112 12 C114 -4, 134 -8, 140 -6 C138 12, 124 22, 112 12 Z" fill="#f43f5e" />
      {/* Apple Silhouette Quadrants */}
      <path
        d="M95 36 C74 36, 58 24, 38 26 C12 28, -4 54, 0 88 C4 132, 34 188, 62 188 C76 188, 84 180, 95 180 Z"
        fill="url(#holL)"
      />
      <path
        d="M95 36 C116 36, 132 24, 152 26 C176 28, 188 48, 184 64 C162 76, 160 112, 184 126 C176 158, 152 188, 128 188 C114 188, 106 180, 95 180 Z"
        fill="url(#holR)"
      />
      {/* Crisp White Gift Ribbons & Bow */}
      <rect x="90" y="34" width="10" height="148" fill="#ffffff" />
      <rect x="4" y="102" width="176" height="10" fill="#ffffff" />
      <ellipse cx="78" cy="96" rx="18" ry="10" transform="rotate(-18 78 96)" fill="none" stroke="#ffffff" strokeWidth="6" />
      <ellipse cx="112" cy="96" rx="18" ry="10" transform="rotate(18 112 96)" fill="none" stroke="#ffffff" strokeWidth="6" />
      <circle cx="95" cy="107" r="7" fill="#ffffff" />
    </g>
  </svg>
);

export const AirPodsPro3Art: React.FC = () => (
  <svg
    viewBox="120 55 400 280"
    className="mx-auto w-full max-w-[440px] herolarge:max-w-[500px] h-auto max-h-[340px] select-none"
    role="img"
    aria-label="Pair of white AirPods Pro 3 earbuds"
  >
    <defs>
      <radialGradient id="podShade" cx="0.38" cy="0.32" r="0.68">
        <stop offset="0%" stopColor="#ffffff" />
        <stop offset="72%" stopColor="#eef0f4" />
        <stop offset="100%" stopColor="#d1d5db" />
      </radialGradient>
      <filter id="podShadow" x="-15%" y="-10%" width="130%" height="130%">
        <feDropShadow dx="0" dy="16" stdDeviation="14" floodColor="#0f172a" floodOpacity="0.12" />
      </filter>
    </defs>

    {/* Left Earbud */}
    <g filter="url(#podShadow)">
      <ellipse cx="190" cy="160" rx="46" ry="56" fill="#e5e7eb" />
      <ellipse cx="238" cy="138" rx="68" ry="62" fill="url(#podShade)" />
      <rect x="252" y="168" width="44" height="146" rx="22" fill="url(#podShade)" />
      <rect x="261" y="302" width="26" height="8" rx="4" fill="#374151" />
      <rect x="258" y="88" width="22" height="44" rx="11" transform="rotate(-24 258 88)" fill="#1f2937" />
      <ellipse cx="212" cy="166" rx="9" ry="18" transform="rotate(-24 212 166)" fill="#111827" />
    </g>

    {/* Right Earbud */}
    <g filter="url(#podShadow)">
      <ellipse cx="450" cy="160" rx="46" ry="56" fill="#e5e7eb" />
      <ellipse cx="402" cy="138" rx="68" ry="62" fill="url(#podShade)" />
      <rect x="344" y="168" width="44" height="146" rx="22" fill="url(#podShade)" />
      <rect x="353" y="302" width="26" height="8" rx="4" fill="#374151" />
      <rect x="360" y="88" width="22" height="44" rx="11" transform="rotate(24 360 88)" fill="#1f2937" />
      <ellipse cx="428" cy="166" rx="9" ry="18" transform="rotate(24 428 166)" fill="#111827" />
    </g>
  </svg>
);

export const PromoTileArt: React.FC<{
  kind: 'ipad' | 'watch' | 'macbookNeo' | 'homeview' | 'upgrade' | 'card';
}> = ({ kind }) => {
  if (kind === 'ipad') {
    return (
      <svg viewBox="0 0 420 260" className="mx-auto h-[220px] sm:h-[250px] w-auto" role="img" aria-label="Colorful iPad A16 lineup with Magic Keyboard Folio">
        <rect x="195" y="24" width="110" height="145" rx="12" transform="rotate(14 195 24)" fill="#e2e8f0" stroke="#cbd5e1" strokeWidth="2" />
        <rect x="170" y="34" width="110" height="145" rx="12" transform="rotate(-8 170 34)" fill="#fde047" />
        <rect x="138" y="48" width="110" height="145" rx="12" transform="rotate(-24 138 48)" fill="#fb7185" />
        <rect x="118" y="76" width="110" height="140" rx="12" transform="rotate(-38 118 76)" fill="#60a5fa" />
        {/* Front iPad on White Keyboard */}
        <rect x="150" y="112" width="136" height="94" rx="8" fill="#111827" />
        <rect x="156" y="118" width="124" height="82" rx="4" fill="#a855f7" />
        <circle cx="204" cy="156" r="24" fill="#22d3ee" opacity="0.85" />
        <circle cx="236" cy="162" r="20" fill="#f43f5e" opacity="0.85" />
        <polygon points="150,208 286,208 332,238 186,244" fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="1.5" />
      </svg>
    );
  }

  if (kind === 'watch') {
    return (
      <svg viewBox="0 0 440 250" className="mx-auto h-[210px] sm:h-[235px] w-auto" role="img" aria-label="Apple Watch Series 12 heart rate display and optical sensor">
        {/* Left Watch Front (62 BPM Heart Rate) */}
        <rect x="86" y="10" width="84" height="230" rx="22" fill="#1c1917" />
        <rect x="64" y="44" width="128" height="156" rx="34" fill="#44403c" stroke="#78716c" strokeWidth="3" />
        <rect x="72" y="52" width="112" height="140" rx="28" fill="#1a0508" />
        <text x="148" y="74" fontFamily="Inter, sans-serif" fontSize="10" fontWeight="600" fill="#ffffff">
          10:09
        </text>
        <circle cx="128" cy="112" r="28" fill="#dc2626" opacity="0.35" />
        <text x="128" y="116" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="22" fontWeight="800" fill="#ffffff">
          62
        </text>
        <text x="128" y="128" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="8" fill="#fca5a5">
          BPM
        </text>
        <polyline points="82,165 96,158 110,168 124,152 140,164 156,156 174,162" fill="none" stroke="#ef4444" strokeWidth="2" />

        {/* Right Watch Rear (Glowing Green Optical Heart Rate Sensor) */}
        <rect x="270" y="10" width="84" height="230" rx="22" fill="#1c1917" />
        <rect x="248" y="44" width="128" height="156" rx="34" fill="#44403c" stroke="#78716c" strokeWidth="3" />
        <circle cx="312" cy="122" r="44" fill="#142615" stroke="#292524" strokeWidth="4" />
        <circle cx="312" cy="122" r="26" fill="#16a34a" opacity="0.45" />
        <circle cx="312" cy="122" r="12" fill="#4ade80" />
        {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
          <circle
            key={deg}
            cx={312 + Math.cos((deg * Math.PI) / 180) * 21}
            cy={122 + Math.sin((deg * Math.PI) / 180) * 21}
            r="3"
            fill="#86efac"
          />
        ))}
      </svg>
    );
  }

  if (kind === 'macbookNeo') {
    return (
      <svg viewBox="0 0 440 250" className="mx-auto h-[215px] sm:h-[240px] w-auto" role="img" aria-label="MacBook Neo laptop">
        <rect x="92" y="34" width="256" height="164" rx="12" fill="#111827" />
        <rect x="100" y="42" width="240" height="148" rx="6" fill="#fef08a" />
        {[0, 1, 2, 3, 4].map((i) => (
          <rect
            key={i}
            x={108 + i * 46}
            y="50"
            width="38"
            height="132"
            rx="19"
            fill={i % 2 === 0 ? '#22c55e' : '#84cc16'}
            opacity="0.88"
          />
        ))}
        <rect x="68" y="198" width="304" height="10" rx="5" fill="#d9f99d" stroke="#a3e635" strokeWidth="1.5" />
      </svg>
    );
  }

  if (kind === 'homeview') {
    return (
      <svg viewBox="0 0 440 250" className="mx-auto h-[215px] sm:h-[240px] w-auto" role="img" aria-label="Two Apple HomeView smart home displays">
        {/* Left Speaker Base + Angled Screen */}
        <rect x="126" y="176" width="66" height="48" rx="18" fill="#e5e7eb" stroke="#d1d5db" />
        <rect x="96" y="78" width="108" height="108" rx="20" fill="#111827" />
        <circle cx="150" cy="132" r="34" fill="#ea580c" />
        <circle cx="150" cy="132" r="24" fill="#fb923c" />

        {/* Right Speaker Base + Larger HomeView Screen */}
        <rect x="234" y="172" width="76" height="56" rx="22" fill="#e5e7eb" stroke="#d1d5db" />
        <rect x="222" y="48" width="128" height="130" rx="22" fill="#111827" />
        <rect x="230" y="56" width="112" height="114" rx="16" fill="#d97706" />
        <text x="286" y="88" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="24" fontWeight="700" fill="#fef3c7" opacity="0.85">
          10:09
        </text>
        <circle cx="286" cy="130" r="26" fill="#9a3412" />
      </svg>
    );
  }

  if (kind === 'upgrade') {
    return (
      <svg viewBox="0 0 420 250" className="mx-auto h-[215px] sm:h-[240px] w-auto" role="img" aria-label="Apple Upgrade iPhone with colorful petals">
        <rect x="115" y="56" width="120" height="140" rx="24" transform="rotate(-24 175 126)" fill="#ef4444" opacity="0.82" />
        <rect x="185" y="56" width="120" height="140" rx="24" transform="rotate(24 245 126)" fill="#a855f7" opacity="0.78" />
        <rect x="158" y="34" width="104" height="196" rx="22" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="3" />
        <rect x="166" y="44" width="88" height="48" rx="14" fill="#f1f5f9" stroke="#e2e8f0" />
        <circle cx="180" cy="58" r="8" fill="#1e293b" />
        <circle cx="180" cy="78" r="8" fill="#1e293b" />
        <circle cx="198" cy="68" r="8" fill="#1e293b" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 420 250" className="mx-auto h-[215px] sm:h-[240px] w-auto" role="img" aria-label="Titanium Apple Card">
      <g transform="translate(210, 128) rotate(-32) translate(-120, -76)">
        <rect x="6" y="14" width="240" height="152" rx="16" fill="#000000" opacity="0.09" />
        <rect x="0" y="0" width="240" height="152" rx="16" fill="#f4f4f6" stroke="#d4d4d8" strokeWidth="2" />
        <rect x="184" y="62" width="32" height="24" rx="5" fill="#d4d4d8" stroke="#a1a1aa" />
        <circle cx="34" cy="34" r="10" fill="#a1a1aa" />
        <text x="26" y="126" fontFamily="Inter, sans-serif" fontSize="11" fontWeight="500" fill="#52525b">
          Marisa Robertson
        </text>
      </g>
    </svg>
  );
};
