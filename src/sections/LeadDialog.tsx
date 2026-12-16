import * as Dialog from '@radix-ui/react-dialog';
import { X } from 'lucide-react';
import { useId, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { Arrow } from '../components/ui';
import { sendLead, type Lead, type LeadResult } from '../config/api';
import { site, telHref } from '../config/site';
import { catalogGroups } from '../content/colourCatalog';
import { useI18n } from '../i18n';

type LeadType = Lead['type'];
type Field = 'name' | 'phone' | 'email' | 'company' | 'product' | 'finish' | 'area_m2' | 'message';
type Failure = Extract<LeadResult, { ok: false }>['reason'];

/** What each request asks for besides the contacts and the message. */
const extraFields: Record<LeadType, Field[]> = {
  general: [],
  quote: ['product', 'finish', 'area_m2'],
  sample: ['product', 'finish'],
  technical: ['product'],
};

// The same rules as the backend (apps/leads/serializers.py).
const validPhone = (v: string) => /^\+?[\d\s\-()]{7,20}$/.test(v) && v.replace(/\D/g, '').length >= 7;
const validEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
/** "1 200,5" → "1200.50"; '' when it is not a usable area. */
const parseArea = (v: string) => {
  const n = Number(v.replace(/\s/g, '').replace(',', '.'));
  return n >= 0.01 && n < 1e8 ? n.toFixed(2) : '';
};

/** Where the request came from, kept within the backend's 500 characters. */
function pageUrl() {
  const { origin, pathname, search } = window.location;
  const full = origin + pathname + search;
  return full.length <= 500 ? full : origin + pathname;
}

interface LeadDialogProps {
  type: LeadType;
  title: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function LeadDialog({ type, title, open, onOpenChange }: LeadDialogProps) {
  const { t } = useI18n();
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="lightbox-overlay" />
        {/* A stray click outside must not throw away a half-filled form. */}
        <Dialog.Content className="lightbox lead-dialog" aria-describedby={undefined} onInteractOutside={(e) => e.preventDefault()}>
          <div className="lead-head">
            <Dialog.Title className="lead-title">{title}</Dialog.Title>
            <Dialog.Close className="cert-btn" aria-label={t.lead.close}>
              <X size={18} strokeWidth={1.5} />
            </Dialog.Close>
          </div>
          <LeadForm type={type} />
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

function LeadForm({ type }: { type: LeadType }) {
  const { t, locale } = useI18n();
  const l = t.lead;
  const id = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [failure, setFailure] = useState<Failure | null>(null);
  const [state, setState] = useState<'idle' | 'sending' | 'sent'>('idle');
  const extra = extraFields[type];

  const errorText = (field: string) => (l.errors as Record<string, string>)[field] ?? l.errors.other;

  const showErrors = (fields: string[]) => {
    setErrors(Object.fromEntries(fields.map((f) => [f, errorText(f)])));
    const first = [...(formRef.current?.elements ?? [])].find((el) => fields.includes((el as HTMLInputElement).name));
    (first as HTMLElement | undefined)?.focus();
  };

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (state === 'sending') return;
    const data = new FormData(e.currentTarget);
    const value = (name: string) => String(data.get(name) ?? '').trim();

    const invalid: Field[] = [];
    if (value('name').length < 2) invalid.push('name');
    if (!validPhone(value('phone'))) invalid.push('phone');
    if (value('email') && !validEmail(value('email'))) invalid.push('email');
    if (value('area_m2') && !parseArea(value('area_m2'))) invalid.push('area_m2');
    setFailure(null);
    showErrors(invalid);
    if (invalid.length) return;

    const lead: Lead = { type, name: value('name'), phone: value('phone'), language: locale, page_url: pageUrl() };
    for (const key of ['email', 'company', 'product', 'finish', 'message', 'website'] as const) {
      if (value(key)) lead[key] = value(key);
    }
    if (value('area_m2')) lead.area_m2 = parseArea(value('area_m2'));

    setState('sending');
    const result = await sendLead(lead);
    if (result.ok) {
      setState('sent');
      return;
    }
    setState('idle');
    setFailure(result.reason);
    showErrors(result.fields);
  };

  if (state === 'sent') {
    return (
      <div className="lead-sent" role="status">
        <p className="lead-sent-title">{l.sentTitle}</p>
        <p>{l.sentText}</p>
        <Dialog.Close className="btn">{l.close}</Dialog.Close>
      </div>
    );
  }

  /** Attributes every control shares; the error text is tied to its field. */
  const control = (name: Field) => ({
    id: `${id}-${name}`,
    name,
    'aria-invalid': errors[name] ? true : undefined,
    'aria-describedby': errors[name] ? `${id}-${name}-error` : undefined,
  });
  const field = (name: Field, label: string, input: ReactNode, { required = false, wide = false } = {}) => (
    <div className={`lead-field ${wide ? 'is-wide' : ''}`}>
      <label htmlFor={`${id}-${name}`}>
        {label}
        {!required && <small> ({l.optional})</small>}
      </label>
      {input}
      {errors[name] && (
        <p className="lead-error" id={`${id}-${name}-error`}>
          {errors[name]}
        </p>
      )}
    </div>
  );
  const select = (name: Field, options: { id: string; name: string }[]) => (
    <select {...control(name)} defaultValue="">
      <option value="">{l.choose}</option>
      {options.map((o) => (
        <option key={o.id} value={o.id}>
          {o.name}
        </option>
      ))}
    </select>
  );

  return (
    <form className="lead-form" ref={formRef} onSubmit={onSubmit} noValidate>
      <p className="lead-intro">{l.intro}</p>
      <div className="lead-grid">
        {field('name', l.name, <input {...control('name')} type="text" autoComplete="name" maxLength={120} required />, { required: true })}
        {field(
          'phone',
          l.phone,
          <input {...control('phone')} type="tel" autoComplete="tel" maxLength={20} placeholder="+998 90 123 45 67" required />,
          { required: true },
        )}
        {field('email', l.email, <input {...control('email')} type="email" autoComplete="email" maxLength={254} />)}
        {field('company', l.company, <input {...control('company')} type="text" autoComplete="organization" maxLength={160} />)}
        {extra.includes('product') && field('product', l.product, select('product', t.products.items))}
        {extra.includes('finish') &&
          field('finish', l.finish, select('finish', catalogGroups.map((g) => ({ id: g.id, name: g.name[locale] }))))}
        {extra.includes('area_m2') && field('area_m2', l.area, <input {...control('area_m2')} type="text" inputMode="decimal" maxLength={14} />)}
        {field('message', l.message, <textarea {...control('message')} rows={4} maxLength={3000} />, { wide: true })}
      </div>
      <div className="lead-trap" aria-hidden="true">
        <input type="text" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <div className="lead-foot">
        <button type="submit" className="btn red" disabled={state === 'sending'}>
          {state === 'sending' ? l.sending : l.submit}
          {state !== 'sending' && <Arrow />}
        </button>
        <p className="lead-failure" role="alert">
          {failure && l[failure]}
          {failure && failure !== 'invalid' && <a href={telHref(site.phones[0])}>{site.phones[0]}</a>}
        </p>
      </div>
    </form>
  );
}
