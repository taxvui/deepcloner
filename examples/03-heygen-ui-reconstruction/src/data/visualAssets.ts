// Original vector SVG data-URI artwork (no unauthorized hotlinked photos or third-party assets; zero broken images)

function svgUri(svg: string): string {
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg.trim())}`;
}

export function makeAvatarPortrait(opts: {
  bg1: string;
  bg2: string;
  hair: string;
  skin: string;
  outfit: string;
  accent?: string;
  studioDark?: boolean;
}): string {
  const { bg1, bg2, hair, skin, outfit, accent = '#ffffff', studioDark = false } = opts;
  return svgUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 360" width="480" height="360">
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${bg1}"/>
          <stop offset="100%" stop-color="${bg2}"/>
        </linearGradient>
        <radialGradient id="glowL" cx="0.2" cy="0.4" r="0.5">
          <stop offset="0%" stop-color="${studioDark ? '#f59e0b' : '#ffffff'}" stop-opacity="${studioDark ? '0.24' : '0.35'}"/>
          <stop offset="100%" stop-color="${bg1}" stop-opacity="0"/>
        </radialGradient>
        <radialGradient id="glowR" cx="0.82" cy="0.35" r="0.5">
          <stop offset="0%" stop-color="${studioDark ? '#a855f7' : '#38bdf8'}" stop-opacity="${studioDark ? '0.28' : '0.18'}"/>
          <stop offset="100%" stop-color="${bg2}" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="480" height="360" fill="url(#bg)"/>
      <rect width="480" height="360" fill="url(#glowL)"/>
      <rect width="480" height="360" fill="url(#glowR)"/>
      ${
        studioDark
          ? `<rect x="44" y="210" width="90" height="64" rx="10" fill="#78350f" opacity="0.45"/>
             <rect x="352" y="214" width="88" height="60" rx="10" fill="#312e81" opacity="0.45"/>
             <line x1="150" y1="0" x2="90" y2="260" stroke="#ffffff" stroke-opacity="0.06" stroke-width="6"/>
             <line x1="330" y1="0" x2="395" y2="260" stroke="#ffffff" stroke-opacity="0.06" stroke-width="6"/>`
          : `<rect x="30" y="34" width="110" height="140" rx="12" fill="#ffffff" opacity="0.22"/>
             <rect x="340" y="54" width="106" height="120" rx="12" fill="#0f172a" opacity="0.05"/>`
      }
      <!-- Hair back -->
      <path d="M188 118 C184 68, 296 68, 292 118 L302 210 C272 220, 208 220, 178 210 Z" fill="${hair}"/>
      <!-- Shoulders / Outfit -->
      <path d="M128 360 C134 268, 178 244, 240 244 C302 244, 346 268, 352 360 Z" fill="${outfit}"/>
      <!-- Inner shirt / lapel -->
      <path d="M214 244 L240 302 L266 244 Z" fill="${accent}" opacity="0.92"/>
      <!-- Neck -->
      <rect x="223" y="196" width="34" height="54" rx="14" fill="${skin}"/>
      <!-- Head -->
      <ellipse cx="240" cy="146" rx="44" ry="54" fill="${skin}"/>
      <!-- Hair top -->
      <path d="M196 134 C198 84, 284 82, 284 134 C272 108, 222 104, 196 134 Z" fill="${hair}"/>
      <!-- Eyes & Smile -->
      <circle cx="224" cy="144" r="3.4" fill="#1e293b"/>
      <circle cx="256" cy="144" r="3.4" fill="#1e293b"/>
      <path d="M215 134 Q224 130 232 134" stroke="${hair}" stroke-width="2.4" fill="none" stroke-linecap="round"/>
      <path d="M248 134 Q256 130 265 134" stroke="${hair}" stroke-width="2.4" fill="none" stroke-linecap="round"/>
      <path d="M228 168 Q240 177 252 168" stroke="#b45309" stroke-width="2.6" fill="none" stroke-linecap="round"/>
    </svg>
  `);
}

function escXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export function makeTemplateSlide(opts: {
  bg1: string;
  bg2: string;
  badge: string;
  headline1: string;
  headline2: string;
  sub: string;
  titleColor: string;
  pillColor: string;
  avatarSkin: string;
  avatarOutfit: string;
  avatarHair: string;
}): string {
  return svgUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360" width="640" height="360">
      <defs>
        <linearGradient id="tbg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${opts.bg1}"/>
          <stop offset="100%" stop-color="${opts.bg2}"/>
        </linearGradient>
      </defs>
      <rect width="640" height="360" rx="16" fill="url(#tbg)"/>
      <circle cx="540" cy="280" r="150" fill="${opts.pillColor}" opacity="0.22"/>
      <rect x="520" y="24" width="96" height="52" rx="26" fill="${opts.pillColor}" opacity="0.32"/>
      <text x="568" y="57" text-anchor="middle" font-family="Inter, sans-serif" font-size="22" font-weight="700" fill="${opts.titleColor}">${escXml(opts.badge)}</text>
      <text x="44" y="128" font-family="Inter, sans-serif" font-size="34" font-weight="800" fill="${opts.titleColor}">${escXml(opts.headline1)}</text>
      <text x="44" y="170" font-family="Inter, sans-serif" font-size="34" font-weight="800" fill="${opts.titleColor}">${escXml(opts.headline2)}</text>
      <text x="44" y="212" font-family="Inter, sans-serif" font-size="15" font-weight="500" fill="${opts.titleColor}" opacity="0.78">${escXml(opts.sub)}</text>
      <!-- Presenter figure on right -->
      <path d="M372 360 C380 264, 418 242, 472 242 C526 242, 564 264, 572 360 Z" fill="${opts.avatarOutfit}"/>
      <rect x="456" y="198" width="32" height="50" rx="12" fill="${opts.avatarSkin}"/>
      <ellipse cx="472" cy="152" rx="40" ry="49" fill="${opts.avatarSkin}"/>
      <path d="M432 140 C434 94, 510 94, 512 140 C496 116, 452 114, 432 140 Z" fill="${opts.avatarHair}"/>
      <circle cx="458" cy="150" r="3" fill="#1e293b"/>
      <circle cx="486" cy="150" r="3" fill="#1e293b"/>
      <path d="M461 172 Q472 180 483 172" stroke="#9a3412" stroke-width="2.5" fill="none" stroke-linecap="round"/>
    </svg>
  `);
}

export const STUDIO_DARK_STAGE_ANNIE = makeAvatarPortrait({
  bg1: '#161524',
  bg2: '#23192d',
  hair: '#3b2618',
  skin: '#eac0a2',
  outfit: '#111827',
  accent: '#1f2937',
  studioDark: true,
});
