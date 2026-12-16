import { useId, useState } from 'react';
import { categories, paintsOf, typicalGloss, type CategoryId, type Config, type Paint, type RalColour, ralColours } from '../../content/factory';
import type { FactoryText } from '../../content/factoryText';
import { useI18n } from '../../i18n';

/** Light colours need dark text on top of them. */
const isLight = (hex: string) => {
  const n = parseInt(hex.slice(1), 16);
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  return 0.299 * r + 0.587 * g + 0.114 * b > 150;
};

const ralGroup = new Map(ralColours.map((c) => [c.code, c.group]));

interface ColourPickerProps {
  texts: FactoryText['colours'];
  paint: Paint;
  onPick: (patch: Partial<Config>) => void;
  /** In the configurator: no headings between the RAL groups, smaller chips. */
  compact?: boolean;
}

/** Category chips and the colours of the chosen category. */
export function ColourPicker({ texts, paint, onPick, compact = false }: ColourPickerProps) {
  const { locale } = useI18n();
  const inputId = useId();
  // Kept while the visitor looks at other categories. Two pickers share the page, so a
  // custom colour chosen in the other one wins.
  const [lastCode, setLastCode] = useState('');
  const customCode = paint.cat === 'custom' ? paint.name : lastCode;
  const visible = categories.filter((c) => c.id === 'custom' || paintsOf(c.id, locale).length > 0);
  const paints = paint.cat === 'custom' ? [] : paintsOf(paint.cat, locale);

  const customPaint = (text: string): Paint => {
    const value = text.trim();
    // A RAL code we know the shade of is also shown on the coil.
    const known = ralColours.find((c) => c.code.replace(/\D/g, '') === value.replace(/\D/g, '') && /^(ral)?\s*\d{4}$/i.test(value));
    return { cat: 'custom', id: 'custom', code: known?.code ?? (value || texts.custom), name: text, hex: known?.hex };
  };
  const chooseCategory = (cat: CategoryId) => {
    const next = cat === 'custom' ? customPaint(customCode) : paintsOf(cat, locale)[0];
    onPick({ paint: next, ...(typicalGloss[cat] && { gloss: typicalGloss[cat] }) });
  };

  const chips = (list: Paint[]) => (
    <ul className="paint-list">
      {list.map((p) => (
        <li key={p.id}>
          <button
            type="button"
            className={p.hex ? 'ral-chip' : 'ral-chip paint-swatch'}
            aria-pressed={paint.id === p.id}
            aria-label={p.hex ? p.code : `${p.code} — ${p.name}`}
            title={p.hex ? p.code : `${p.code} — ${p.name}`}
            onClick={() => onPick({ paint: p })}
            style={p.hex ? { background: p.hex, color: isLight(p.hex) ? '#111' : '#fff' } : undefined}
          >
            {p.image && <img src={p.image} alt="" loading="lazy" decoding="async" />}
            <span>{p.code.replace(/^(RAL|ALS-) ?/, '')}</span>
          </button>
        </li>
      ))}
    </ul>
  );

  return (
    <div className={`colour-picker${compact ? ' is-compact' : ''}`}>
      <div className="cfg-chips" role="group" aria-label={texts.categoryLabel}>
        {visible.map((c) => (
          <button key={c.id} type="button" className="chip" aria-pressed={paint.cat === c.id} onClick={() => paint.cat !== c.id && chooseCategory(c.id)}>
            {texts.categories[c.id]}
          </button>
        ))}
      </div>
      {paint.cat === 'custom' ? (
        <div className="custom-colour">
          {!compact && <h3>{texts.customTitle}</h3>}
          <p>{texts.customText}</p>
          <label htmlFor={inputId}>{texts.customLabel}</label>
          <input
            id={inputId}
            className="field-input"
            value={customCode}
            maxLength={60}
            placeholder={texts.customPlaceholder}
            onChange={(e) => {
              setLastCode(e.target.value);
              onPick({ paint: customPaint(e.target.value) });
            }}
          />
        </div>
      ) : paint.cat === 'ral' && !compact ? (
        (Object.keys(texts.ralGroups) as RalColour['group'][]).map((g) => (
          <div className="ral-group" key={g}>
            <h3>{texts.ralGroups[g]}</h3>
            {chips(paints.filter((p) => ralGroup.get(p.code) === g))}
          </div>
        ))
      ) : (
        chips(paints)
      )}
    </div>
  );
}
