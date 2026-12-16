import { useId, type CSSProperties } from 'react';
import type { Paint } from '../../content/factory';

/** Face ring ellipse of the coil (the face is seen at an angle, so circles become ellipses). */
const FACE = { cx: 196, cy: 214, rx: 104, ry: 168 };
/** Depth of the coil: the back face sits up and to the right of the front face. */
const DEPTH = { x: 168, y: -34 };

const { cx, cy, rx, ry } = FACE;
const bx = cx + DEPTH.x;
const by = cy + DEPTH.y;
const rings = Array.from({ length: 15 }, (_, i) => 50 + i * 8);
// Strip leaves the coil along its bottom edge and runs forward-right over the floor.
const p1 = { x: cx + 8, y: cy + ry - 4 };
const p2 = { x: bx + 4, y: by + ry - 2 };
const L = { x: 250, y: 46 };
const strip = `M${p1.x} ${p1.y} L${p2.x} ${p2.y} L${p2.x + L.x} ${p2.y + L.y} L${p1.x + L.x} ${p1.y + L.y} Z`;
const body = `M${cx} ${cy - ry} L${bx} ${by - ry} A${rx} ${ry} 0 0 1 ${bx} ${by + ry} L${cx} ${cy + ry} Z`;

interface CoilProps {
  label: string;
  paint: Pick<Paint, 'hex' | 'image'>;
  /** Gloss in GU (5–90): how sharp and bright the reflections are. */
  gloss?: number;
  animated?: boolean;
}

/**
 * Aluminium coil in 3D (lying on its side) unrolling a painted strip. The painted surface
 * takes a colour or a texture picture; the rings "spin" by moving their dashes.
 */
export function Coil({ label, paint, gloss = 40, animated = false }: CoilProps) {
  // Several coils share the page, so gradient ids must be unique.
  const uid = `coil${useId().replace(/\W/g, '')}`;
  const url = (id: string) => `url(#${uid}-${id})`;
  const shine = Math.min(1, Math.max(0, gloss / 90));
  const style = { '--coil': paint.hex ?? '#8d9196', '--shine': shine.toFixed(2) } as CSSProperties;
  return (
    <svg className={`coil${animated ? ' is-animated' : ''}`} viewBox="60 6 590 440" role="img" aria-label={label} style={style}>
      <defs>
        <radialGradient id={`${uid}-face`} cx="42%" cy="36%" r="75%">
          <stop offset="0" stopColor="#f1f2f3" />
          <stop offset="0.5" stopColor="#a9abaf" />
          <stop offset="1" stopColor="#56585c" />
        </radialGradient>
        <linearGradient id={`${uid}-shade`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#000" stopOpacity="0.18" />
          <stop offset="0.28" stopColor="#fff" stopOpacity="0.1" />
          <stop offset="0.7" stopColor="#000" stopOpacity="0.25" />
          <stop offset="1" stopColor="#000" stopOpacity="0.6" />
        </linearGradient>
        {/* Mirror-like reflection bands: fade in with the gloss level. */}
        <linearGradient id={`${uid}-gloss`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0.08" stopColor="#fff" stopOpacity="0" />
          <stop offset="0.17" stopColor="#fff" stopOpacity="0.85" />
          <stop offset="0.24" stopColor="#fff" stopOpacity="0.75" />
          <stop offset="0.27" stopColor="#fff" stopOpacity="0.08" />
          <stop offset="0.52" stopColor="#fff" stopOpacity="0" />
          <stop offset="0.56" stopColor="#fff" stopOpacity="0.28" />
          <stop offset="0.6" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`${uid}-strip`} x1="0" y1="0" x2="1" y2="0.3">
          <stop offset="0" stopColor="#000" stopOpacity="0.45" />
          <stop offset="0.35" stopColor="#000" stopOpacity="0.1" />
          <stop offset="1" stopColor="#fff" stopOpacity="0.12" />
        </linearGradient>
        <linearGradient id={`${uid}-shine`} x1="0" x2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset="0.5" stopColor="#fff" stopOpacity="0.9" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <clipPath id={`${uid}-strip-clip`}>
          <path d={strip} />
        </clipPath>
        <clipPath id={`${uid}-body-clip`}>
          <path d={body} />
        </clipPath>
      </defs>

      {/* floor shadow */}
      <ellipse cx={cx + 150} cy={cy + ry + 34} rx="250" ry="24" fill="#000" opacity="0.5" />

      {/* unrolled strip on the floor */}
      <g clipPath={url('strip-clip')}>
        <path className="coil-fill" d={strip} />
        {paint.image && (
          <image href={paint.image} x={p1.x - 4} y={p2.y - 130} width={p2.x - p1.x + L.x + 8} height="260" preserveAspectRatio="xMidYMid slice" />
        )}
        <path d={strip} fill={url('strip')} />
        <rect className="coil-shine" x="360" y={p1.y - 60} width="130" height="160" fill={url('shine')} />
      </g>
      <path d={`M${p1.x + L.x} ${p1.y + L.y} L${p2.x + L.x} ${p2.y + L.y}`} stroke="rgba(255,255,255,.35)" strokeWidth="1.5" />

      {/* cylinder body: back face + the painted outer wrap */}
      <path className="coil-fill" d={body} />
      {paint.image && (
        <g clipPath={url('body-clip')}>
          <image href={paint.image} x={cx} y={by - ry} width={DEPTH.x + rx} height={ry * 2 - DEPTH.y} preserveAspectRatio="xMidYMid slice" />
        </g>
      )}
      <path d={body} fill={url('shade')} />
      <path className="coil-gloss" d={body} fill={url('gloss')} />

      {/* front face: rolled aluminium layers */}
      <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={url('face')} />
      {!paint.image && <ellipse className="coil-paint" cx={cx} cy={cy} rx={rx - 3} ry={ry - 5} fill="none" strokeWidth="6" />}
      <g className="coil-rings">
        {rings.map((r, i) => (
          <ellipse
            key={r}
            cx={cx}
            cy={cy}
            rx={(r * rx) / ry}
            ry={r}
            fill="none"
            stroke="rgba(30,32,35,.3)"
            strokeWidth="1"
            strokeDasharray={i % 2 ? '170 26' : '118 30 32 16'}
          />
        ))}
      </g>
      {/* core */}
      <ellipse cx={cx} cy={cy} rx={(44 * rx) / ry} ry="44" fill="#0b0c0d" />
      <ellipse cx={cx} cy={cy} rx={(44 * rx) / ry} ry="44" fill="none" stroke="rgba(255,255,255,.25)" strokeWidth="2" />
    </svg>
  );
}

/** Side view of a coil with the inner diameter marked. */
export function CoilSide({ label, caption }: { label: string; caption: string }) {
  return (
    <svg className="coil-side" viewBox="0 0 320 240" role="img" aria-label={label}>
      <circle cx="160" cy="112" r="96" fill="#b4b7ba" />
      {Array.from({ length: 9 }, (_, i) => (
        <circle key={i} cx="160" cy="112" r={92 - i * 6} fill="none" stroke="rgba(20,22,25,.35)" strokeWidth="1" />
      ))}
      <circle cx="160" cy="112" r="38" fill="#0e1012" />
      <path d="M122 112 H198 M128 107 L122 112 L128 117 M192 107 L198 112 L192 117" fill="none" stroke="#e3262e" strokeWidth="1.6" />
      <text x="160" y="228" textAnchor="middle" fill="#c9c9c7" fontSize="12">
        {caption}
      </text>
    </svg>
  );
}

/** Simple façade elevation whose cladding panels take the selected colour or texture. */
export function FacadePreview({ paint, label }: { paint: Paint; label: string }) {
  const uid = `facade${useId().replace(/\W/g, '')}`;
  const w = 64;
  const h = 46;
  const cells = Array.from({ length: 7 }).flatMap((_, r) =>
    Array.from({ length: 6 }).map((__, c) => ({
      key: `${r}-${c}`,
      x: 18 + c * w,
      y: 14 + r * h,
      // Window bands every other column on the middle rows.
      glass: r > 0 && r < 6 && c % 2 === 1,
    })),
  );
  return (
    <svg
      className="facade"
      viewBox="0 0 420 360"
      role="img"
      aria-label={`${label}: ${paint.code}`}
      style={{ '--ral': paint.hex ?? '#8d9196' } as CSSProperties}
    >
      <defs>
        <linearGradient id={`${uid}-glass`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#5f7d94" />
          <stop offset="0.5" stopColor="#1b2833" />
          <stop offset="1" stopColor="#0d141a" />
        </linearGradient>
        <linearGradient id={`${uid}-light`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.18" />
          <stop offset="0.6" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <clipPath id={`${uid}-panels`}>
          {cells.filter((c) => !c.glass).map((c) => <rect key={c.key} x={c.x} y={c.y} width={w - 4} height={h - 4} />)}
        </clipPath>
      </defs>
      <rect width="420" height="360" fill="#16191c" />
      <g clipPath={`url(#${uid}-panels)`}>
        <rect className="facade-panel" width="420" height="360" />
        {paint.image && <image href={paint.image} width="420" height="360" preserveAspectRatio="xMidYMid slice" />}
      </g>
      {cells.map((c) => (
        <rect key={c.key} x={c.x} y={c.y} width={w - 4} height={h - 4} fill={`url(#${uid}-${c.glass ? 'glass' : 'light'})`} />
      ))}
      <rect y="338" width="420" height="22" fill="#0c0d0e" />
    </svg>
  );
}
