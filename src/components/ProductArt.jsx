import { useId } from "react";

/**
 * Original product illustrations drawn with SVG.
 * No external images are needed, so the project works fully offline.
 */
export default function ProductArt({ type = "watch", className = "" }) {
  const uid = useId().replace(/:/g, "");
  const gold = `gold${uid}`;
  const dark = `dark${uid}`;
  const glow = `glow${uid}`;

  const defs = (
    <defs>
      <linearGradient id={gold} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#f6e8bd" />
        <stop offset="0.5" stopColor="#c9a45c" />
        <stop offset="1" stopColor="#7a5a22" />
      </linearGradient>
      <radialGradient id={dark} cx="0.5" cy="0.4" r="0.75">
        <stop offset="0" stopColor="#2c2720" />
        <stop offset="1" stopColor="#0c0b09" />
      </radialGradient>
      <radialGradient id={glow} cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stopColor="#c9a45c" stopOpacity="0.35" />
        <stop offset="1" stopColor="#c9a45c" stopOpacity="0" />
      </radialGradient>
    </defs>
  );

  const ticks = Array.from({ length: 12 }, (_, i) => {
    const a = (i * 30 * Math.PI) / 180;
    const long = i % 3 === 0;
    const r1 = 62;
    const r2 = long ? 52 : 57;
    return (
      <line
        key={i}
        x1={100 + r1 * Math.sin(a)}
        y1={100 - r1 * Math.cos(a)}
        x2={100 + r2 * Math.sin(a)}
        y2={100 - r2 * Math.cos(a)}
        stroke={`url(#${gold})`}
        strokeWidth={long ? 3 : 1.5}
        strokeLinecap="round"
      />
    );
  });

  const art = {
    watch: (
      <>
        <rect x="76" y="6" width="48" height="52" rx="10" fill={`url(#${dark})`} stroke={`url(#${gold})`} strokeWidth="2" />
        <rect x="76" y="142" width="48" height="52" rx="10" fill={`url(#${dark})`} stroke={`url(#${gold})`} strokeWidth="2" />
        <rect x="124" y="92" width="9" height="16" rx="3" fill={`url(#${gold})`} />
        <circle cx="100" cy="100" r="76" fill={`url(#${gold})`} />
        <circle cx="100" cy="100" r="70" fill={`url(#${dark})`} />
        <circle cx="100" cy="100" r="66" fill="none" stroke="#c9a45c55" strokeWidth="1" />
        {ticks}
        <circle cx="100" cy="130" r="11" fill="none" stroke="#c9a45c88" strokeWidth="1.5" />
        <line x1="100" y1="130" x2="100" y2="123" stroke={`url(#${gold})`} strokeWidth="1.5" strokeLinecap="round" />
        <line x1="100" y1="100" x2="100" y2="58" stroke={`url(#${gold})`} strokeWidth="3.5" strokeLinecap="round">
          <animateTransform attributeName="transform" type="rotate" from="0 100 100" to="360 100 100" dur="60s" repeatCount="indefinite" />
        </line>
        <line x1="100" y1="100" x2="132" y2="100" stroke={`url(#${gold})`} strokeWidth="4.5" strokeLinecap="round">
          <animateTransform attributeName="transform" type="rotate" from="0 100 100" to="360 100 100" dur="720s" repeatCount="indefinite" />
        </line>
        <line x1="100" y1="112" x2="100" y2="46" stroke="#f6e8bd" strokeWidth="1.2" strokeLinecap="round">
          <animateTransform attributeName="transform" type="rotate" from="0 100 100" to="360 100 100" dur="6s" repeatCount="indefinite" />
        </line>
        <circle cx="100" cy="100" r="4.5" fill={`url(#${gold})`} />
      </>
    ),
    ring: (
      <>
        <ellipse cx="100" cy="132" rx="56" ry="50" fill="none" stroke={`url(#${gold})`} strokeWidth="12" />
        <ellipse cx="100" cy="132" rx="56" ry="50" fill="none" stroke="#f6e8bd66" strokeWidth="2" />
        <path d="M82 80 L118 80 L130 62 L100 34 L70 62 Z" fill="#e9f3ff" stroke={`url(#${gold})`} strokeWidth="3" strokeLinejoin="round" />
        <path d="M70 62 L130 62 M82 80 L100 62 L118 80 M100 34 L100 62" stroke="#9cc4f0" strokeWidth="1.5" fill="none" />
        <path d="M100 34 L70 62 L100 62 Z" fill="#ffffff" opacity="0.7" />
        <g fill="#fff">
          <path d="M150 38 l3 9 l9 3 l-9 3 l-3 9 l-3 -9 l-9 -3 l9 -3 z">
            <animate attributeName="opacity" values="1;0.2;1" dur="2s" repeatCount="indefinite" />
          </path>
          <path d="M46 52 l2 6 l6 2 l-6 2 l-2 6 l-2 -6 l-6 -2 l6 -2 z">
            <animate attributeName="opacity" values="0.2;1;0.2" dur="2.4s" repeatCount="indefinite" />
          </path>
        </g>
      </>
    ),
    pendant: (
      <>
        <path d="M28 20 Q100 150 172 20" fill="none" stroke={`url(#${gold})`} strokeWidth="3" strokeDasharray="2 4" strokeLinecap="round" />
        <circle cx="100" cy="112" r="7" fill={`url(#${gold})`} />
        <path d="M100 116 C60 150 70 192 100 192 C130 192 140 150 100 116 Z" fill="#1f4aa8" stroke={`url(#${gold})`} strokeWidth="4" strokeLinejoin="round" />
        <path d="M100 126 C78 150 82 176 96 182 C90 160 94 140 100 126 Z" fill="#6c9cff" opacity="0.75" />
        <circle cx="100" cy="116" r="3" fill="#fff" opacity="0.8" />
      </>
    ),
    perfume: (
      <>
        <rect x="84" y="14" width="32" height="30" rx="5" fill={`url(#${gold})`} />
        <rect x="90" y="42" width="20" height="14" fill={`url(#${gold})`} opacity="0.85" />
        <rect x="46" y="56" width="108" height="130" rx="18" fill={`url(#${dark})`} stroke={`url(#${gold})`} strokeWidth="3" />
        <rect x="58" y="68" width="14" height="104" rx="7" fill="#ffffff" opacity="0.12" />
        <rect x="76" y="96" width="68" height="52" rx="4" fill="none" stroke={`url(#${gold})`} strokeWidth="1.5" />
        <text x="110" y="120" textAnchor="middle" fontFamily="Cormorant Garamond, serif" fontSize="15" fill="#e8d3a2" letterSpacing="2">AURELIA</text>
        <line x1="86" y1="128" x2="134" y2="128" stroke="#c9a45c" strokeWidth="1" />
        <text x="110" y="140" textAnchor="middle" fontFamily="Montserrat, sans-serif" fontSize="6" fill="#c9a45c" letterSpacing="3">PARIS · 100 ML</text>
      </>
    ),
    bag: (
      <>
        <path d="M66 70 C66 20 134 20 134 70" fill="none" stroke={`url(#${gold})`} strokeWidth="8" strokeLinecap="round" />
        <path d="M30 70 H170 L184 186 H16 Z" fill={`url(#${dark})`} stroke={`url(#${gold})`} strokeWidth="3" strokeLinejoin="round" />
        <path d="M30 70 H170" stroke="#c9a45c55" strokeWidth="1.5" />
        <path d="M44 84 H156 M40 176 H160" stroke="#c9a45c55" strokeWidth="1.2" strokeDasharray="4 4" />
        <rect x="86" y="86" width="28" height="22" rx="4" fill={`url(#${gold})`} />
        <circle cx="100" cy="97" r="4" fill="#0c0b09" />
      </>
    ),
  };

  return (
    <svg className={className} viewBox="0 0 200 200" role="img" aria-label={type} xmlns="http://www.w3.org/2000/svg">
      {defs}
      <circle cx="100" cy="100" r="98" fill={`url(#${glow})`} />
      {art[type] ?? art.watch}
    </svg>
  );
}
