import { Button, delay, Img } from '../components/ui';
import { visibleStats } from '../config/stats';
import { formatNumber, useCountUp } from '../hooks/useCountUp';
import { useI18n } from '../i18n';
import { BASE } from '../routes';
import { useState } from 'react';

// BASE keeps the paths working under the GitHub Pages prefix (/alstar-web/).
const VIDEO_SRC = `${BASE}videos/alstar-why.mp4`;
const POSTER_SRC = `${BASE}images/why-facility-1672.webp`;

export function Why() {
  const { t } = useI18n();
  const [playing, setPlaying] = useState(false);
  const items = visibleStats(t);
  const { ref, values } = useCountUp<HTMLDListElement>(items.map((i) => i.value));

  return (
    <section className="section" id="why" aria-labelledby="why-title">
      <div className="container">
        <div className="why-grid">
          <div className="reveal">
            <div className="eyebrow" aria-hidden="true">
              01 /
            </div>
            <h2 className="title" id="why-title">
              {t.why.title}
            </h2>
            <p className="small-copy why-copy">{t.why.copy}</p>
            <Button href="#contact">{t.why.cta}</Button>
          </div>
          <div className="media why-media reveal" style={delay(120)}>
            {playing ? (
              <video
                src={VIDEO_SRC}
                poster={POSTER_SRC}
                controls
                autoPlay
                playsInline
                preload="none"
                aria-label={t.why.videoLabel}
              />
            ) : (
              <button type="button" className="why-video-trigger" onClick={() => setPlaying(true)} aria-label={t.why.videoLabel}>
                <Img name="why-facility" alt={t.why.imageAlt} sizes="(max-width: 1100px) 100vw, 60vw" />
                <span className="play" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
        <dl className="stats reveal" ref={ref}>
          {items.map((item, i) => (
            <div className="stat" key={item.key}>
              <dt>{item.label}</dt>
              <dd className="num">
                {formatNumber(values[i])}
                {item.suffix}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
