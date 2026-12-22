import { CircleCheck, X } from 'lucide-react';
import { useEffect, useId, useRef, useState, type FormEvent, type HTMLAttributes, type ReactNode } from 'react';
import { API_URL, sendLead, type Lead } from '../../config/api';
import { site } from '../../config/site';
import { coatingOptions, type CoatingOption, type Config } from '../../content/factory';
import { factoryText, type FactoryText } from '../../content/factoryText';
import { useI18n } from '../../i18n';
import { coatingText, formatNumber, paintText, specExtras, tonnesText } from './spec';

export interface OrderValues {
  company: string;
  name: string;
  phone: string;
  email: string;
  place: string;
  /** Index in `customers.items`, or "other". */
  activity: string;
  tonnes: string;
  thickness: string;
  width: string;
  coating: CoatingOption | '';
  /** Used only when `coating` is "custom". */
  coatingName: string;
  colour: string;
  extra: string;
}

export const emptyOrder: OrderValues = {
  company: '',
  name: '',
  phone: '',
  email: '',
  place: '',
  activity: '',
  tonnes: '',
  thickness: '',
  width: '',
  coating: '',
  coatingName: '',
  colour: '',
  extra: '',
};

/** The part of the form the configurator fills in. */
export const orderFrom = (c: Config, f: FactoryText): Partial<OrderValues> => ({
  tonnes: tonnesText(c.tonnes, f),
  thickness: formatNumber(c.thickness, f, 2),
  width: String(c.width),
  coating: c.coating,
  coatingName: c.coatingName,
  colour: paintText(c.paint, f),
});

/**
 * The sales team reads requests in the admin and in Telegram, in Uzbek. The API has no
 * fields for coil parameters, so they go into the message, one per line. Telegram shows
 * the first 1000 characters: free text comes last.
 */
function messageOf(v: OrderValues, config: Config | null): string {
  const uz = factoryText.uz;
  const { fields } = uz.order;
  const activity = v.activity === 'other' ? uz.order.other : uz.customers.items[Number(v.activity)];
  const rows: [string, string | undefined][] = [
    [fields.place, v.place],
    [fields.activity, v.activity ? activity : ''],
    [fields.tonnes, v.tonnes],
    [fields.thickness, v.thickness],
    [fields.width, v.width],
    [fields.coating, v.coating && coatingText(v.coating, v.coatingName, uz)],
    [fields.colour, v.colour],
    ...(config ? ([[uz.configurator.fields.gloss, `${config.gloss} GU`], ...specExtras(config, uz)] as [string, string][]) : []),
    [fields.extra, v.extra],
  ];
  return ['Bo‘yalgan alyuminiy rulon', ...rows.filter(([, x]) => x?.trim()).map(([k, x]) => `${k}: ${x!.trim()}`)].join('\n');
}

type Errors = Partial<Record<keyof OrderValues, string>>;
type State = 'idle' | 'sending' | 'done' | 'check' | 'limit' | 'failed';

interface OrderFormProps {
  texts: FactoryText;
  values: OrderValues;
  onChange: (patch: Partial<OrderValues>) => void;
  onReset: () => void;
  /** Configuration attached to the request, if the visitor made one. */
  config: Config | null;
  onDetach: () => void;
}

export function OrderForm({ texts: f, values, onChange, onReset, config, onDetach }: OrderFormProps) {
  const { locale } = useI18n();
  const o = f.order;
  const id = useId();
  const form = useRef<HTMLFormElement>(null);
  const done = useRef<HTMLDivElement>(null);
  const [errors, setErrors] = useState<Errors>({});
  const [state, setState] = useState<State>('idle');
  const [website, setWebsite] = useState('');

  useEffect(() => {
    if (state === 'done') done.current?.focus();
  }, [state]);

  /** Same rules as the API (apps/leads/serializers.py). */
  const validate = (): Errors => {
    const e: Errors = {};
    for (const k of ['company', 'name', 'phone'] as const) if (values[k].trim().length < 2) e[k] = o.errors.required;
    const phone = values.phone.trim();
    if (!e.phone && (!/^\+?[\d\s\-()]{7,20}$/.test(phone) || phone.replace(/\D/g, '').length < 7)) e.phone = o.errors.phone;
    if (values.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim())) e.email = o.errors.email;
    if (values.tonnes.trim() && !(Number(values.tonnes.replace(',', '.')) > 0)) e.tonnes = o.errors.tonnes;
    return e;
  };

  const showErrors = (e: Errors) => {
    setErrors(e);
    setState('check');
    const first = Object.keys(emptyOrder).find((k) => k in e);
    form.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
  };

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    if (state === 'sending') return;
    const found = validate();
    if (Object.keys(found).length) return showErrors(found);
    setErrors({});
    const message = messageOf(values, config);
    const lead: Lead = {
      type: 'quote',
      name: values.name.trim(),
      phone: values.phone.trim(),
      email: values.email.trim(),
      company: values.company.trim(),
      message,
      language: locale,
      page_url: window.location.origin + window.location.pathname,
      website,
    };
    if (!API_URL) {
      // A build without the API: hand the request to the visitor's mail app.
      const text = [lead.company, lead.name, lead.phone, lead.email, '', message].join('\n');
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(`${site.name} — ${f.getQuote}`)}&body=${encodeURIComponent(text)}`;
      return;
    }
    setState('sending');
    const result = await sendLead(lead);
    if (result.ok) return setState('done');
    const rejected: Errors = {};
    for (const key of result.fields) {
      if (key === 'phone' || key === 'email') rejected[key] = o.errors[key];
      else if (key === 'name') rejected.name = o.errors.required;
      else if (key === 'company') rejected.company = o.errors.check;
    }
    if (Object.keys(rejected).length) return showErrors(rejected);
    setState(result.reason === 'limit' ? 'limit' : 'failed');
  };

  if (state === 'done') {
    return (
      <div className="order-done" ref={done} tabIndex={-1} role="status">
        <CircleCheck size={40} strokeWidth={1.4} aria-hidden="true" />
        <h3>{o.successTitle}</h3>
        <p>{o.success}</p>
        <button
          type="button"
          className="btn"
          onClick={() => {
            onReset();
            setState('idle');
          }}
        >
          {o.again}
        </button>
      </div>
    );
  }

  const field = (key: keyof FactoryText['order']['fields'], control: (props: HTMLAttributes<HTMLElement> & { id: string; name: string }) => ReactNode, required = false) => {
    const fid = `${id}-${key}`;
    return (
      <div className={`order-field${key === 'company' || key === 'extra' ? ' is-wide' : ''}`}>
        <label htmlFor={fid}>
          {o.fields[key]}
          {required && <i aria-hidden="true"> *</i>}
        </label>
        {control({
          id: fid,
          name: key,
          className: 'field-input',
          'aria-invalid': errors[key] ? true : undefined,
          'aria-describedby': errors[key] ? `${fid}-error` : undefined,
        })}
        {errors[key] && (
          <p className="order-error" id={`${fid}-error`}>
            {errors[key]}
          </p>
        )}
      </div>
    );
  };
  const set = (key: keyof OrderValues, value: string) => {
    onChange({ [key]: value });
    if (errors[key]) setErrors(({ [key]: _, ...rest }) => rest);
  };
  const input = (key: keyof FactoryText['order']['fields'], { required = false, ...rest }: React.InputHTMLAttributes<HTMLInputElement> = {}) =>
    field(
      key,
      (p) => <input {...p} maxLength={120} aria-required={required || undefined} {...rest} value={values[key]} onChange={(e) => set(key, e.target.value)} />,
      required,
    );

  return (
    <form className="order-form" ref={form} onSubmit={submit} noValidate>
      {input('company', { required: true, autoComplete: 'organization' })}
      {input('name', { required: true, autoComplete: 'name' })}
      {input('phone', { required: true, type: 'tel', autoComplete: 'tel', maxLength: 20, placeholder: '+998' })}
      {input('email', { type: 'email', autoComplete: 'email' })}
      {input('place')}
      {field('activity', (p) => (
        <select {...p} value={values.activity} onChange={(e) => set('activity', e.target.value)}>
          <option value="">{o.choose}</option>
          {f.customers.items.map((x, i) => (
            <option key={x} value={i}>
              {x}
            </option>
          ))}
          <option value="other">{o.other}</option>
        </select>
      ))}
      {input('tonnes', { inputMode: 'decimal', maxLength: 10 })}
      {input('thickness', { inputMode: 'decimal', maxLength: 20 })}
      {input('width', { inputMode: 'numeric', maxLength: 20 })}
      {field('coating', (p) => (
        <>
          <select {...p} value={values.coating} onChange={(e) => set('coating', e.target.value)}>
            <option value="">{o.choose}</option>
            {coatingOptions.map((x) => (
              <option key={x} value={x}>
                {f.configurator.coatingOptions[x]}
              </option>
            ))}
          </select>
          {values.coating === 'custom' && (
            <input
              className="field-input order-coating-name"
              name="coatingName"
              aria-label={f.configurator.coatingName}
              placeholder={f.configurator.coatingName}
              maxLength={60}
              value={values.coatingName}
              onChange={(e) => set('coatingName', e.target.value)}
            />
          )}
        </>
      ))}
      {input('colour')}
      {field('extra', (p) => (
        <textarea {...p} rows={4} maxLength={1000} value={values.extra} onChange={(e) => set('extra', e.target.value)} />
      ))}
      {/* Honeypot: people never see this field, bots fill it in. */}
      <div className="order-trap" aria-hidden="true">
        <input name="website" tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} />
      </div>
      {config && (
        <div className="order-config">
          <div>
            <strong>{o.fromConfigurator}</strong>
            <p>{[`${config.gloss} GU`, ...specExtras(config, f).map(([k, v]) => `${k}: ${v}`)].join(' · ')}</p>
          </div>
          <button type="button" onClick={onDetach} aria-label={o.remove} title={o.remove}>
            <X size={16} aria-hidden="true" />
          </button>
        </div>
      )}
      <div className="order-submit">
        <button type="submit" className="btn red" aria-disabled={state === 'sending'}>
          {state === 'sending' ? o.sending : o.submit}
          <span aria-hidden="true">→</span>
        </button>
        <p role="alert">{state === 'check' || state === 'limit' || state === 'failed' ? o.errors[state] : ''}</p>
      </div>
    </form>
  );
}
