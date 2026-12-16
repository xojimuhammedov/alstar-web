// Drawings for the coating plant page: ACP layers and the ten application cards.
//
// TODO(ALSTAR): the designer is picking the best of 320 plant and product photos. Until
// they arrive the application cards use these drawings instead of stock photos.
import type { ReactNode } from 'react';
import type { ApplicationId } from '../../content/factory';

/** Isometric slab: top face plus the two visible edges. */
function Slab({ y, t, top, side, stroke }: { y: number; t: number; top: string; side: string; stroke: string }) {
  return (
    <g stroke={stroke} strokeWidth="1.2" strokeLinejoin="round">
      <path d={`M20 ${y + 52} L190 ${y + 104} V${y + 104 + t} L20 ${y + 52 + t} Z`} fill={side} />
      <path d={`M190 ${y + 104} L360 ${y + 52} V${y + 52 + t} L190 ${y + 104 + t} Z`} fill={side} style={{ filter: 'brightness(.78)' }} />
      <path d={`M190 ${y} L360 ${y + 52} L190 ${y + 104} L20 ${y + 52} Z`} fill={top} />
    </g>
  );
}

const layerLook = [
  { t: 2, top: 'rgba(190,215,235,.3)', side: 'rgba(190,215,235,.45)', stroke: 'rgba(220,235,245,.6)' },
  { t: 4, top: '#8f1a20', side: '#6d1217', stroke: 'rgba(255,255,255,.2)' },
  { t: 8, top: 'url(#acp-metal)', side: '#8b8f94', stroke: '#e3262e' },
  { t: 34, top: '#3a3e43', side: '#2a2d31', stroke: 'rgba(255,255,255,.16)' },
  { t: 8, top: 'url(#acp-metal)', side: '#8b8f94', stroke: '#e3262e' },
  { t: 4, top: '#6f7479', side: '#54585d', stroke: 'rgba(255,255,255,.2)' },
];

/** Exploded view of an ACP panel; numbers match the list next to it. */
export function AcpLayers({ label }: { label: string }) {
  const gap = 62;
  const ys = layerLook.map((_, i) => 8 + i * gap + (i > 3 ? 30 : 0));
  return (
    <svg className="acp-layers" viewBox="0 0 440 468" role="img" aria-label={label}>
      <defs>
        <linearGradient id="acp-metal" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#8e9398" />
          <stop offset="0.45" stopColor="#eceef0" />
          <stop offset="1" stopColor="#9a9ea3" />
        </linearGradient>
      </defs>
      {/* bottom layer first, so upper layers overlap it */}
      {layerLook.map((l, i) => <Slab key={i} y={ys[i]} {...l} />).reverse()}
      {ys.map((y, i) => {
        const red = i === 2 || i === 4;
        return (
          <g key={i} aria-hidden="true">
            <path d={`M362 ${y + 52} H404`} stroke={red ? '#e3262e' : 'rgba(255,255,255,.35)'} />
            <circle cx="418" cy={y + 52} r="13" fill={red ? '#e3262e' : 'none'} stroke={red ? '#e3262e' : 'rgba(255,255,255,.35)'} />
            <text x="418" y={y + 56.5} textAnchor="middle" fontSize="12" fontWeight="700" fill="#fff">
              {i + 1}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

const range = (n: number) => Array.from({ length: n }, (_, i) => i);
const M = 'url(#app-metal)';
const D = 'url(#app-dark)';
const edge = 'rgba(0,0,0,.45)';
const red = '#e3262e';

const art: Record<ApplicationId, ReactNode> = {
  acp: (
    <g strokeLinejoin="round">
      <path d="M60 120 L200 66 L290 96 L150 152 Z" fill={M} stroke={red} />
      <path d="M60 120 L150 152 V158 L60 126 Z M150 152 L290 96 V102 L150 158 Z" fill="#7b8085" />
      <path d="M60 126 L150 158 V176 L60 144 Z" fill="#2b2f33" />
      <path d="M150 158 L290 102 V120 L150 176 Z" fill="#202326" />
      <path d="M60 144 L150 176 V182 L60 150 Z M150 176 L290 120 V126 L150 182 Z" fill="#9aa0a5" stroke={red} />
      <path d="M60 120 L200 66 Q196 46 178 48 L52 94 Q48 108 60 120 Z" fill="rgba(200,222,238,.32)" stroke="rgba(225,238,248,.6)" />
    </g>
  ),
  roller: (
    <g>
      <rect x="80" y="30" width="160" height="150" fill="#0c0e10" stroke="#3a3e43" strokeWidth="4" />
      <rect x="86" y="110" width="148" height="64" fill="url(#app-glass)" />
      <path d="M160 110 V174" stroke="#3a3e43" strokeWidth="4" />
      <rect x="72" y="20" width="176" height="24" rx="3" fill={D} stroke={edge} />
      {range(7).map((i) => <rect key={i} x="86" y={44 + i * 10} width="148" height="9" rx="2" fill={M} />)}
      <rect x="86" y="114" width="148" height="5" fill={red} />
    </g>
  ),
  garage: (
    <g>
      <path d="M44 72 L160 20 L276 72 V182 H44 Z" fill={D} stroke="#3a3e43" strokeWidth="2" />
      <path d="M34 76 L160 18 L286 76" fill="none" stroke={M} strokeWidth="7" />
      {range(4).map((r) => (
        <g key={r}>
          <rect x="78" y={84 + r * 24} width="164" height="22" fill={M} stroke={edge} />
          {range(4).map((c) => <rect key={c} x={84 + c * 40} y={88 + r * 24} width="32" height="14" fill="none" stroke="rgba(0,0,0,.28)" />)}
        </g>
      ))}
      <rect x="150" y="166" width="20" height="4" fill={red} />
    </g>
  ),
  roofing: (
    <g>
      <path d="M70 118 H250 V184 H70 Z" fill="#1b1e21" />
      <rect x="98" y="134" width="34" height="30" fill="url(#app-glass)" />
      <rect x="188" y="134" width="34" height="30" fill="url(#app-glass)" />
      <path d="M96 36 H224 L282 118 H38 Z" fill={M} />
      {range(9).map((i) => <path key={i} d={`M${96 + i * 16} 36 L${38 + i * 30.5} 118`} stroke={edge} strokeWidth="2" />)}
      <path d="M36 118 H284 V126 H36 Z" fill="#6d7277" />
      <path d="M262 126 V184" stroke={red} strokeWidth="6" />
    </g>
  ),
  ceiling: (
    <g>
      <path d="M110 84 H210 V146 H110 Z" fill="#1b1e21" />
      <path d="M20 190 L110 146 H210 L300 190 Z" fill="#121416" />
      {range(9).map((i) => (
        <path key={i} d={`M${20 + i * 31.8} 14 H${40 + i * 31.8} L${118 + i * 10.4} 84 H${111 + i * 10.4} Z`} fill={i === 4 ? red : M} />
      ))}
      <path d="M20 14 L110 84 V146 L20 190 Z M300 14 L210 84 V146 L300 190 Z" fill={D} />
    </g>
  ),
  sandwich: (
    <g strokeLinejoin="round">
      <path d="M50 84 L206 34 L286 62 L130 116 Z" fill={M} />
      {range(6).map((i) => <path key={i} d={`M${63 + i * 13.4} ${88.6 + i * 4.6} L${219 + i * 13.4} ${38.6 + i * 4.6}`} stroke="rgba(0,0,0,.3)" strokeWidth="2" />)}
      <path d="M50 90 L130 122 V168 L50 136 Z" fill="#c8a24a" />
      <path d="M130 122 L286 68 V114 L130 168 Z" fill="#a98534" />
      <path d="M50 84 L130 116 V122 L50 90 Z M130 116 L286 62 V68 L130 122 Z" fill="#7b8085" />
      <path d="M50 136 L130 168 V174 L50 142 Z M130 168 L286 114 V120 L130 174 Z" fill={red} />
    </g>
  ),
  facade: (
    <g>
      {range(4).map((r) =>
        range(3).map((c) => (
          <path
            key={`${r}-${c}`}
            d={`M${60 + c * 36} ${58 - c * 10 + r * (32 + c * 2)} l33 -9 v${28 + c * 2} l-33 5 Z`}
            fill={c === 1 && r % 2 ? 'url(#app-glass)' : D}
          />
        )),
      )}
      {range(4).map((r) =>
        range(4).map((c) => (
          <rect key={`${r}-${c}`} x={170 + c * 28} y={26 + r * 39} width="26" height="36" fill={(r + c) % 3 === 1 ? 'url(#app-glass)' : r === 2 && c === 2 ? red : M} />
        )),
      )}
      <path d="M40 184 H290" stroke="#3a3e43" strokeWidth="3" />
    </g>
  ),
  signage: (
    <g>
      <path d="M104 112 V184 M216 112 V184" stroke={M} strokeWidth="8" />
      <rect x="50" y="40" width="220" height="76" fill={M} />
      <rect x="58" y="48" width="204" height="60" fill="#111315" />
      <text x="160" y="90" textAnchor="middle" fontSize="35" fontWeight="800" letterSpacing="3" fill={red}>
        ALSTAR
      </text>
      <path d="M76 184 H244" stroke="#3a3e43" strokeWidth="3" />
    </g>
  ),
  appliance: (
    <g>
      <rect x="66" y="18" width="84" height="164" rx="4" fill={M} stroke={edge} />
      <path d="M66 78 H150" stroke={edge} strokeWidth="2.5" />
      <path d="M78 46 V68 M78 90 V130" stroke="#33373b" strokeWidth="4" strokeLinecap="round" />
      <rect x="170" y="84" width="92" height="98" rx="3" fill={M} stroke={edge} />
      <rect x="180" y="114" width="72" height="50" fill="#0d0f11" />
      <path d="M182 108 H250" stroke="#33373b" strokeWidth="4" strokeLinecap="round" />
      {range(4).map((i) => <circle key={i} cx={188 + i * 14} cy="95" r="4" fill={i === 3 ? red : '#33373b'} />)}
    </g>
  ),
  furniture: (
    <g>
      <rect x="44" y="24" width="232" height="50" fill={D} stroke={edge} />
      {range(4).map((i) => <rect key={i} x={47 + i * 57.5} y="27" width="54.5" height="44" fill={i === 1 ? red : M} />)}
      <rect x="36" y="104" width="248" height="8" fill="#6d7277" />
      <rect x="44" y="112" width="232" height="66" fill={D} />
      {range(3).map((i) => (
        <g key={i}>
          <rect x={47 + i * 76.6} y="115" width="73.6" height="60" fill={M} />
          <path d={`M${72 + i * 76.6} 123 h24`} stroke="#33373b" strokeWidth="3" strokeLinecap="round" />
        </g>
      ))}
      <path d="M52 178 V186 M268 178 V186" stroke="#6d7277" strokeWidth="5" />
    </g>
  ),
};

/** Shared gradients; render once before the first <ApplicationArt>. */
export function ArtDefs() {
  return (
    <svg className="art-defs" width="0" height="0" aria-hidden="true">
      <defs>
        <linearGradient id="app-metal" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#82878c" />
          <stop offset="0.45" stopColor="#dfe2e4" />
          <stop offset="1" stopColor="#8d9297" />
        </linearGradient>
        <linearGradient id="app-dark" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#33373b" />
          <stop offset="1" stopColor="#1c1f22" />
        </linearGradient>
        <linearGradient id="app-glass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#5f7d94" />
          <stop offset="0.5" stopColor="#1b2833" />
          <stop offset="1" stopColor="#0d141a" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function ApplicationArt({ id, label }: { id: ApplicationId; label: string }) {
  return (
    <svg className="app-art" viewBox="0 0 320 200" role="img" aria-label={label}>
      {art[id]}
    </svg>
  );
}
