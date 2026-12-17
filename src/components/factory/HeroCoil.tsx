import { useEffect, useRef, useState, type CSSProperties } from 'react';
import type { Paint } from '../../content/factory';
import { Coil } from './Coil';
import type { CoilScene } from './coilScene';

interface HeroCoilProps {
  label: string;
  paint: Paint;
  gloss: number;
  /** Swatch dot style of the tag. */
  dot: CSSProperties;
}

/** Tag offset from the leader's start on the coil (design: up and to the right). */
const TAG_DX = 52;
const TAG_DY = -30;
/** Room the tag needs at the right edge of the hero. */
const TAG_ROOM = 150;

/**
 * Hero coil of the coating plant page. The server and first paint show the SVG coil; in
 * the browser a WebGL coil (three.js, loaded once the page is idle) takes its place when
 * its first frame is drawn. Without WebGL the SVG simply stays.
 */
export function HeroCoil({ label, paint, gloss, dot }: HeroCoilProps) {
  const root = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const leader = useRef<SVGPolylineElement>(null);
  const scene = useRef<CoilScene | null>(null);
  const latest = useRef({ paint, gloss });
  latest.current = { paint, gloss };
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const probe = document.createElement('canvas');
    if (!probe.getContext('webgl2') && !probe.getContext('webgl')) return;
    let cancelled = false;

    // The anchor moves every frame while the coil sways: write it to the DOM, not to state.
    const onAnchor = (x: number, y: number, w: number) => {
      const tx = Math.min(x + TAG_DX, w - TAG_ROOM);
      const ty = y + TAG_DY;
      root.current?.style.setProperty('--tx', `${tx}px`);
      root.current?.style.setProperty('--ty', `${ty}px`);
      // Line from the coil to the middle of the tag's left edge.
      leader.current?.setAttribute('points', `${x},${y} ${tx},${ty + 17}`);
    };

    const start = () =>
      import('./coilScene')
        .then(({ createCoilScene }) => {
          if (cancelled) return;
          const s = createCoilScene(el, {
            still: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
            onReady: () => setReady(true),
            onAnchor,
          });
          scene.current = s;
          s.setPaint(latest.current.paint, latest.current.gloss);
        })
        .catch(() => {
          /* the chunk failed: the SVG coil stays */
        });

    // Let the hero picture and the page load first; the 3D chunk is not needed to read it.
    const idle = window.requestIdleCallback ?? ((cb: () => void) => window.setTimeout(cb, 200));
    const cancelIdle = window.cancelIdleCallback ?? window.clearTimeout;
    const id = idle(() => void start(), { timeout: 1500 });
    return () => {
      cancelled = true;
      cancelIdle(id);
      scene.current?.dispose();
      scene.current = null;
    };
  }, []);

  useEffect(() => {
    scene.current?.setPaint(paint, gloss);
  }, [paint.hex, paint.image, gloss]); // eslint-disable-line react-hooks/exhaustive-deps

  const tag = (
    <span className="coil-tag">
      <i style={dot} aria-hidden="true" />
      {paint.code}
    </span>
  );

  return (
    <div ref={root} className={`factory-coil${ready ? ' is-3d' : ''}`}>
      <div className="coil-fallback">
        <Coil label={label} paint={paint} gloss={gloss} animated={!ready} />
        {!ready && tag}
      </div>
      <div className="coil-stage" ref={stage} role={ready ? 'img' : undefined} aria-label={ready ? label : undefined} />
      <svg className="coil-leader" aria-hidden="true">
        <polyline ref={leader} />
      </svg>
      {ready && tag}
    </div>
  );
}
