import { useId, type CSSProperties } from 'react';
import type { Paint } from '../../content/factory';
import { Img } from '../ui';

/** Face ring ellipse of the fallback SVG coil (seen at an angle, so circles become ellipses). */
const FACE = { cx: 196, cy: 214, rx: 104, ry: 168 };
/** Depth of the fallback SVG coil: the back face sits up and to the right of the front face. */
const DEPTH = { x: 168, y: -34 };

const { cx, cy, rx, ry } = FACE;
const bx = cx + DEPTH.x;
const by = cy + DEPTH.y;
const rings = Array.from({ length: 15 }, (_, i) => 50 + i * 8);
const p1 = { x: cx + 8, y: cy + ry - 4 };
const p2 = { x: bx + 4, y: by + ry - 2 };
const L = { x: 250, y: 46 };
const strip = `M${p1.x} ${p1.y} L${p2.x} ${p2.y} L${p2.x + L.x} ${p2.y + L.y} L${p1.x + L.x} ${p1.y + L.y} Z`;
const body = `M${cx} ${cy - ry} L${bx} ${by - ry} A${rx} ${ry} 0 0 1 ${bx} ${by + ry} L${cx} ${cy + ry} Z`;

/** Photorealistic coil renders and pixel-aligned paint masks (outer wrap + unrolled strip). */
const COIL_PHOTOS = {
  preview: {
    name: 'factory-coil-preview' as const,
    w: 1448,
    h: 1086,
    sizes: '(max-width: 1100px) 100vw, 480px',
    body: 'M 415 113 L 728 114 C 892 114 985 280 985 478 C 985 640 924 756 824 806 L 442 862 C 625 858 727 694 727 487 C 727 280 605 113 415 113 Z',
    strip: 'M 442 862 L 1078 906 L 1342 837 L 824 806 Z',
  },
  configurator: {
    name: 'factory-coil-configurator' as const,
    w: 1122,
    h: 842,
    sizes: '(max-width: 1100px) 100vw, 420px',
    body: 'M 356 100 L 616 59 C 725 59 793 190 793 347 C 793 458 748 536 674 562 L 360 635 C 470 632 536 516 536 368 C 536 218 468 100 356 100 Z',
    strip: 'M 358 635 L 722 712 L 996 634 L 674 562 Z',
  },
};

/** Perceived brightness (0–1) of a 6-digit hex colour, used to lift very light RAL tones. */
function hexLuminance(hex?: string): number {
  if (!hex || !/^#[0-9a-f]{6}$/i.test(hex)) return 0.5;
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return (0.299 * r + 0.587 * g + 0.114 * b) / 255;
}

interface CoilProps {
  label: string;
  paint: Pick<Paint, 'hex' | 'image'>;
  /** Gloss in GU (5–90): how sharp and bright the reflections are. */
  gloss?: number;
  animated?: boolean;
  /** Studio render variant; omit for the transparent SVG fallback used in HeroCoil. */
  variant?: keyof typeof COIL_PHOTOS;
}

/**
 * Aluminium coil in 3D (lying on its side) unrolling a painted strip. With `variant`, uses
 * the photorealistic studio render and dynamically tints only the painted outer wrap and strip.
 */
export function Coil({ label, paint, gloss = 40, animated = false, variant }: CoilProps) {
  const uid = `coil${useId().replace(/\W/g, '')}`;
  const shine = Math.min(1, Math.max(0, gloss / 90));
  const style = { '--coil': paint.hex ?? '#8d9196', '--shine': shine.toFixed(2) } as CSSProperties;

  if (variant) {
    const spec = COIL_PHOTOS[variant];
    const lum = hexLuminance(paint.hex);
    const lift = paint.image ? 0.22 : lum > 0.55 ? Number(((lum - 0.55) * 0.72).toFixed(2)) : 0;
    return (
      <div className="coil coil-photo" style={style}>
        <Img name={spec.name} alt={label} sizes={spec.sizes} />
        <svg className="photo-tint is-multiply" viewBox={`0 0 ${spec.w} ${spec.h}`} aria-hidden="true">
          <defs>
            <clipPath id={`${uid}-wrap-m`}>
              <path d={spec.body} />
              <path d={spec.strip} />
            </clipPath>
          </defs>
          <g clipPath={`url(#${uid}-wrap-m)`}>
            {paint.image ? (
              <image href={paint.image} width={spec.w} height={spec.h} preserveAspectRatio="xMidYMid slice" opacity="0.92" />
            ) : (
              <rect className="coil-fill" width={spec.w} height={spec.h} opacity="0.9" />
            )}
          </g>
        </svg>
        <svg className="photo-tint is-screen" viewBox={`0 0 ${spec.w} ${spec.h}`} aria-hidden="true">
          <defs>
            <clipPath id={`${uid}-wrap-s`}>
              <path d={spec.body} />
              <path d={spec.strip} />
            </clipPath>
            <clipPath id={`${uid}-body-s`}>
              <path d={spec.body} />
            </clipPath>
            <linearGradient id={`${uid}-gloss-s`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0.1" stopColor="#fff" stopOpacity="0" />
              <stop offset="0.24" stopColor="#fff" stopOpacity="0.52" />
              <stop offset="0.33" stopColor="#fff" stopOpacity="0.32" />
              <stop offset="0.4" stopColor="#fff" stopOpacity="0" />
              <stop offset="0.54" stopColor="#fff" stopOpacity="0" />
              <stop offset="0.6" stopColor="#fff" stopOpacity="0.18" />
              <stop offset="0.66" stopColor="#fff" stopOpacity="0" />
            </linearGradient>
          </defs>
          {lift > 0 && (
            <g clipPath={`url(#${uid}-wrap-s)`}>
              {paint.image ? (
                <image href={paint.image} width={spec.w} height={spec.h} preserveAspectRatio="xMidYMid slice" opacity={lift} />
              ) : (
                <rect className="coil-fill" width={spec.w} height={spec.h} opacity={lift} />
              )}
            </g>
          )}
          <rect className="coil-gloss" clipPath={`url(#${uid}-body-s)`} width={spec.w} height={spec.h} fill={`url(#${uid}-gloss-s)`} />
        </svg>
      </div>
    );
  }

  const url = (id: string) => `url(#${uid}-${id})`;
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

      <ellipse cx={cx + 150} cy={cy + ry + 34} rx="250" ry="24" fill="#000" opacity="0.5" />

      <g clipPath={url('strip-clip')}>
        <path className="coil-fill" d={strip} />
        {paint.image && (
          <image href={paint.image} x={p1.x - 4} y={p2.y - 130} width={p2.x - p1.x + L.x + 8} height="260" preserveAspectRatio="xMidYMid slice" />
        )}
        <path d={strip} fill={url('strip')} />
        <rect className="coil-shine" x="360" y={p1.y - 60} width="130" height="160" fill={url('shine')} />
      </g>
      <path d={`M${p1.x + L.x} ${p1.y + L.y} L${p2.x + L.x} ${p2.y + L.y}`} stroke="rgba(255,255,255,.35)" strokeWidth="1.5" />

      <path className="coil-fill" d={body} />
      {paint.image && (
        <g clipPath={url('body-clip')}>
          <image href={paint.image} x={cx} y={by - ry} width={DEPTH.x + rx} height={ry * 2 - DEPTH.y} preserveAspectRatio="xMidYMid slice" />
        </g>
      )}
      <path d={body} fill={url('shade')} />
      <path className="coil-gloss" d={body} fill={url('gloss')} />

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
      <ellipse cx={cx} cy={cy} rx={(44 * rx) / ry} ry="44" fill="#0b0c0d" />
      <ellipse cx={cx} cy={cy} rx={(44 * rx) / ry} ry="44" fill="none" stroke="rgba(255,255,255,.25)" strokeWidth="2" />
    </svg>
  );
}

/** Side view of a coil with the inner diameter marked across the bore. */
export function CoilSide({ label, caption }: { label: string; caption: string }) {
  return (
    <div className="coil-side">
      <Img name="factory-coil-side" alt={label} sizes="(max-width: 760px) 50vw, 300px" />
      <svg className="coil-side-mark" viewBox="0 0 1447 1087" aria-hidden="true">
        <path
          d="M566 528.5 H874 M594 504 L566 528.5 L594 553 M846 504 L874 528.5 L846 553"
          fill="none"
          stroke="#e3262e"
          strokeWidth="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span className="coil-side-cap">{caption}</span>
    </div>
  );
}

/** Exact pixel bounds of the 27 metal cladding cassettes in factory-facade-preview.png (1448×1086). */
const FACADE_COLS = [
  [135, 322],
  [331, 521],
  [531, 719],
  [729, 919],
  [929, 1117],
  [1128, 1317],
] as const;

const FACADE_ROWS = [
  [58, 194],
  [204, 341],
  [352, 489],
  [499, 635],
  [646, 782],
  [793, 923],
  [931, 1040],
] as const;

const FACADE_PANELS = FACADE_ROWS.flatMap(([y1, y2], r) =>
  FACADE_COLS.flatMap(([x1, x2], c) =>
    r >= 1 && r <= 5 && (c === 1 || c === 3 || c === 5) ? [] : [{ key: `${r}-${c}`, x: x1, y: y1, w: x2 - x1, h: y2 - y1 }],
  ),
);

/** Photorealistic façade elevation whose metal cladding panels take the selected colour or texture. */
export function FacadePreview({ paint, label }: { paint: Paint; label: string }) {
  const uid = `facade${useId().replace(/\W/g, '')}`;
  const lum = hexLuminance(paint.hex);
  const lift = paint.image ? 0.24 : lum > 0.55 ? Number(((lum - 0.55) * 0.78).toFixed(2)) : 0;
  return (
    <div className="facade" style={{ '--ral': paint.hex ?? '#8d9196' } as CSSProperties}>
      <Img name="factory-facade-preview" alt={`${label}: ${paint.code}`} sizes="(max-width: 1100px) 50vw, 320px" />
      <svg className="photo-tint is-multiply" viewBox="0 0 1448 1086" aria-hidden="true">
        <defs>
          <clipPath id={`${uid}-panels-m`}>
            {FACADE_PANELS.map((p) => (
              <rect key={p.key} x={p.x} y={p.y} width={p.w} height={p.h} />
            ))}
          </clipPath>
        </defs>
        <g clipPath={`url(#${uid}-panels-m)`}>
          {paint.image ? (
            <image href={paint.image} width="1448" height="1086" preserveAspectRatio="xMidYMid slice" opacity="0.92" />
          ) : (
            <rect className="facade-panel" width="1448" height="1086" opacity="0.9" />
          )}
        </g>
      </svg>
      {lift > 0 && (
        <svg className="photo-tint is-screen" viewBox="0 0 1448 1086" aria-hidden="true">
          <defs>
            <clipPath id={`${uid}-panels-s`}>
              {FACADE_PANELS.map((p) => (
                <rect key={p.key} x={p.x} y={p.y} width={p.w} height={p.h} />
              ))}
            </clipPath>
          </defs>
          <g clipPath={`url(#${uid}-panels-s)`}>
            {paint.image ? (
              <image href={paint.image} width="1448" height="1086" preserveAspectRatio="xMidYMid slice" opacity={lift} />
            ) : (
              <rect className="facade-panel" width="1448" height="1086" opacity={lift} />
            )}
          </g>
        </svg>
      )}
    </div>
  );
}
