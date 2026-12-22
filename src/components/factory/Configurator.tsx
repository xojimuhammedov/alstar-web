import { AlertTriangle, Check, Copy, Lightbulb } from 'lucide-react';
import { useId, useState, type ReactNode } from 'react';
import { alloys, applicationIds, coatingOptions, films, limits, noticesFor, type Config } from '../../content/factory';
import type { FactoryText } from '../../content/factoryText';
import { Arrow } from '../ui';
import { Coil } from './Coil';
import { ColourPicker } from './ColourPicker';
import { formatNumber, paintText, specExtras, specLine, specText, thicknessText, tonnesText } from './spec';

/** Works on http:// pages and in old browsers too, where the clipboard API is missing. */
async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const area = document.createElement('textarea');
    area.value = text;
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.append(area);
    area.select();
    const ok = document.execCommand('copy');
    area.remove();
    return ok;
  }
}

function Choice<T extends string | number | boolean>({
  legend,
  options,
  value,
  onChange,
  children,
}: {
  legend: string;
  options: { value: T; label: string }[];
  value: T;
  onChange: (v: T) => void;
  children?: ReactNode;
}) {
  return (
    <fieldset className="cfg-field">
      <legend>{legend}</legend>
      <div className="cfg-chips">
        {options.map((o) => (
          <button key={String(o.value)} type="button" className="chip" aria-pressed={o.value === value} onClick={() => onChange(o.value)}>
            {o.label}
          </button>
        ))}
      </div>
      {children}
    </fieldset>
  );
}

function Range({
  label,
  output,
  min,
  max,
  step,
  value,
  onChange,
  marks,
  children,
}: {
  label: string;
  output: string;
  min: number;
  max: number;
  step: number;
  value: number;
  onChange: (v: number) => void;
  marks: [string, string];
  children?: ReactNode;
}) {
  const id = useId();
  return (
    <div className="cfg-field">
      <div className="cfg-range-head">
        <label htmlFor={id}>{label}</label>
        <output htmlFor={id}>{output}</output>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        aria-valuetext={output}
        onChange={(e) => onChange(Number(e.target.value))}
        style={{ backgroundSize: `${((value - min) / (max - min)) * 100}% 2px` }}
      />
      <div className="cfg-marks">
        <span>{marks[0]}</span>
        {children}
        <span>{marks[1]}</span>
      </div>
    </div>
  );
}

interface ConfiguratorProps {
  texts: FactoryText;
  config: Config;
  onChange: (patch: Partial<Config>) => void;
  /** Copies the whole configuration into the order form. */
  onQuote: () => void;
}

export function Configurator({ texts: f, config, onChange, onQuote }: ConfiguratorProps) {
  const c = f.configurator;
  const id = useId();
  const [copied, setCopied] = useState<{ text: string; ok: boolean } | null>(null);
  // Typed text: an empty or half-typed number must not jump back while typing.
  const [typed, setTyped] = useState(tonnesText(config.tonnes, f));
  const { thickness, width, gloss } = limits;
  const notices = noticesFor(config);
  const agree = notices.filter((n) => n !== 'outdoorPe');
  const text = specText(config, f);
  const status = copied?.text === text ? copied : null;

  return (
    <div className="cfg">
      {/* Phones and tablets: the result is below the controls, so a small copy stays in view. */}
      <div className="cfg-mini" aria-hidden="true">
        <Coil variant="configurator" label="" paint={config.paint} gloss={config.gloss} />
        <span>{specLine(config, f)}</span>
      </div>
      <div className="cfg-controls">
        <div className="cfg-field">
          <label htmlFor={`${id}-use`}>{c.fields.use}</label>
          <select id={`${id}-use`} className="field-input" value={config.use} onChange={(e) => onChange({ use: e.target.value as Config['use'] })}>
            {applicationIds.map((a, i) => (
              <option key={a} value={a}>
                {f.applications.items[i].title}
              </option>
            ))}
          </select>
        </div>
        <Choice legend={c.fields.alloy} options={alloys.map((a) => ({ value: a, label: a }))} value={config.alloy} onChange={(alloy) => onChange({ alloy })} />
        <Range
          label={c.fields.thickness}
          output={thicknessText(config, f)}
          {...thickness}
          value={config.thickness}
          onChange={(v) => onChange({ thickness: Math.round(v * 100) / 100 })}
          marks={[formatNumber(thickness.min, f, 2), formatNumber(thickness.max, f, 2)]}
        />
        <Range
          label={c.fields.width}
          output={`${config.width} ${f.units.mm}`}
          min={width.min}
          max={width.max}
          step={width.step}
          value={config.width}
          onChange={(v) => onChange({ width: v })}
          marks={[String(width.min), String(width.max)]}
        >
          <button type="button" className="cfg-standard" onClick={() => onChange({ width: width.standard })}>
            {width.standard} — {c.standard}
          </button>
        </Range>
        <Choice
          legend={c.fields.coating}
          options={coatingOptions.map((x) => ({ value: x, label: c.coatingOptions[x] }))}
          value={config.coating}
          onChange={(coating) => onChange({ coating })}
        >
          {config.coating === 'custom' && (
            <div className="cfg-custom">
              <label htmlFor={`${id}-coating`}>{c.coatingName}</label>
              <input
                id={`${id}-coating`}
                className="field-input"
                value={config.coatingName}
                maxLength={60}
                placeholder={c.coatingNamePlaceholder}
                onChange={(e) => onChange({ coatingName: e.target.value })}
              />
            </div>
          )}
        </Choice>
        <Range
          label={c.fields.gloss}
          output={`${config.gloss} GU`}
          {...gloss}
          value={config.gloss}
          onChange={(v) => onChange({ gloss: v })}
          marks={[String(gloss.min), String(gloss.max)]}
        />
        <div className="cfg-field cfg-wide">
          <span className="cfg-label">{c.fields.colour}</span>
          <ColourPicker compact texts={f.colours} paint={config.paint} onPick={onChange} />
        </div>
        <Choice
          legend={c.fields.film}
          options={films.map((x) => ({ value: x, label: `${x} ${f.units.micron}` }))}
          value={config.film}
          onChange={(film) => onChange({ film })}
        />
        <Choice
          legend={c.fields.antiScratch}
          options={[
            { value: false, label: c.no },
            { value: true, label: c.yes },
          ]}
          value={config.antiScratch}
          onChange={(antiScratch) => onChange({ antiScratch })}
        />
        <div className="cfg-field">
          <label htmlFor={`${id}-t`}>
            {c.fields.tonnes}, {f.units.tonne}
          </label>
          <input
            id={`${id}-t`}
            className="field-input"
            inputMode="decimal"
            value={typed}
            maxLength={6}
            onChange={(e) => {
              const raw = e.target.value.replace(/[^\d.,]/g, '');
              setTyped(raw);
              const n = Number(raw.replace(',', '.'));
              if (n > 0) onChange({ tonnes: n });
            }}
            onBlur={() => setTyped(tonnesText(config.tonnes, f))}
          />
        </div>
      </div>

      <div className="cfg-result">
        <Coil variant="configurator" label={`${f.coil}: ${config.paint.code}`} paint={config.paint} gloss={config.gloss} />
        <h3>{c.specTitle}</h3>
        <p className="cfg-line" aria-live="polite">
          {specLine(config, f)}
        </p>
        <dl className="cfg-extras">
          {[[c.fields.colour, paintText(config.paint, f)], ...specExtras(config, f)].map(([k, v]) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
        {agree.length > 0 && (
          <div className="cfg-notice is-agree">
            <AlertTriangle size={17} strokeWidth={1.7} aria-hidden="true" />
            <div>
              <strong>{c.individual}</strong>
              {agree.map((n) => (
                <p key={n}>{c.notices[n]}</p>
              ))}
            </div>
          </div>
        )}
        {notices.includes('outdoorPe') && (
          <div className="cfg-notice">
            <Lightbulb size={17} strokeWidth={1.7} aria-hidden="true" />
            <div>
              <strong>{c.advice}</strong>
              <p>{c.notices.outdoorPe}</p>
            </div>
          </div>
        )}
        <div className="cfg-actions">
          <a className="btn red" href="#order" onClick={onQuote}>
            {f.getQuote}
            <Arrow />
          </a>
          <button type="button" className="btn" onClick={async () => setCopied({ text, ok: await copyText(text) })}>
            {status?.ok ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
            {status?.ok ? c.copied : c.copy}
          </button>
        </div>
        <p className="cfg-copy-status" role="status">
          {status && !status.ok ? c.copyFailed : ''}
        </p>
      </div>
    </div>
  );
}
