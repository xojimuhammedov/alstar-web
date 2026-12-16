import { useRef, useState } from 'react';
import { Arrow, Button, Img } from '../components/ui';
import { MapPin } from 'lucide-react';
import { SocialLinks } from '../components/SocialLinks';
import { API_URL, type Lead } from '../config/api';
import { site, telHref } from '../config/site';
import { useScrollFrame } from '../hooks/useScrollFrame';
import { useI18n } from '../i18n';
import { LeadDialog } from './LeadDialog';

const mailto = (subject: string) => `mailto:${site.email}?subject=${encodeURIComponent(`${site.name} — ${subject}`)}`;

export function Cta() {
  const { t, locale } = useI18n();
  const [lead, setLead] = useState<Lead['type']>('general');
  const [open, setOpen] = useState(false);
  const bgRef = useRef<HTMLDivElement>(null);

  const requests: { type: Lead['type']; label: string }[] = [
    { type: 'general', label: t.cta.touch },
    { type: 'quote', label: t.cta.quote },
    { type: 'sample', label: t.cta.sample },
    { type: 'technical', label: t.cta.technical },
  ];

  useScrollFrame((reduced) => {
    const bg = bgRef.current;
    if (reduced || !bg?.parentElement) return;
    const r = bg.parentElement.getBoundingClientRect();
    const p = Math.min(1, Math.max(0, (window.innerHeight - r.top) / (window.innerHeight + r.height)));
    bg.style.transform = `translateY(${(p * 24 - 12).toFixed(1)}px)`;
  });

  return (
    <section className="section cta" id="contact" aria-labelledby="contact-title">
      <div className="cta-bg" ref={bgRef}>
        <Img name="cta-bg" alt="" sizes="100vw" />
      </div>
      <div className="container reveal">
        <h2 id="contact-title">{t.cta.title}</h2>
        <p>
          {t.cta.partnerBefore} <strong className="cta-brand">{site.name}</strong> {t.cta.partnerAfter}
        </p>
        <div className="cta-actions">
          {requests.map(({ type, label }) =>
            // Without an API there is nowhere to send the form: open an email instead.
            API_URL ? (
              <button
                type="button"
                key={type}
                className={`btn ${type === 'general' ? 'red' : ''}`.trim()}
                aria-haspopup="dialog"
                onClick={() => {
                  setLead(type);
                  setOpen(true);
                }}
              >
                {label}
                {type === 'general' && <Arrow />}
              </button>
            ) : (
              <Button key={type} variant={type === 'general' ? 'red' : 'outline'} href={mailto(label)} arrow={type === 'general'}>
                {label}
              </Button>
            ),
          )}
        </div>
        <LeadDialog type={lead} title={requests.find((r) => r.type === lead)!.label} open={open} onOpenChange={setOpen} />
        <address className="cta-contacts">
          <span>
            <small>{t.cta.phoneLabel}</small>
            {site.phones.map((p) => (
              <a key={p} href={telHref(p)}>
                {p}
              </a>
            ))}
          </span>
          <span>
            <small>{t.cta.emailLabel}</small>
            <a href={`mailto:${site.email}`}>{site.email}</a>
          </span>
          {site.addressText[locale] && (
            <span>
              <small>{t.cta.addressLabel}</small>
              <a href={site.mapUrl} target="_blank" rel="noopener noreferrer" className="cta-map">
                {site.addressText[locale]}
                <span className="cta-map-link">
                  <MapPin size={13} strokeWidth={1.6} aria-hidden="true" /> {t.cta.mapLink}
                </span>
              </a>
            </span>
          )}
          <span>
            <small>{t.cta.branchLabel}</small>
            {site.branchText[locale]}
          </span>
          <span>
            <small>{t.cta.socialLabel}</small>
            <SocialLinks label={t.cta.socialLabel} />
          </span>
        </address>
      </div>
    </section>
  );
}
