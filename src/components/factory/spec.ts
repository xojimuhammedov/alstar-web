import { applicationIds, type CoatingOption, type Config, type Paint } from '../../content/factory';
import type { FactoryText } from '../../content/factoryText';

export const formatNumber = (n: number, f: FactoryText, digits = 0) => {
  const s = n.toFixed(digits);
  return f.units.comma ? s.replace('.', ',') : s;
};

/** 2.5 → "2,5": as many decimals as the number has. */
export const tonnesText = (n: number, f: FactoryText) => (f.units.comma ? String(n).replace('.', ',') : String(n));

export const thicknessText = (c: Config, f: FactoryText) => `${formatNumber(c.thickness, f, 2)} ${f.units.mm}`;

/** "RAL 7016", or "ALS-029 — Wood" for a texture. */
export const paintText = (p: Paint, f: FactoryText) =>
  p.cat === 'ral' || (p.cat === 'custom' && p.code === f.colours.custom) ? p.code : `${p.code} — ${f.colours.categories[p.cat]}`;

/** "PVDF", "Individual qoplama — epoksid bo‘yoq" or "Mutaxassis tavsiyasi". */
export const coatingText = (coating: CoatingOption, name: string, f: FactoryText) => {
  const label = f.configurator.coatingOptions[coating];
  return coating === 'custom' && name.trim() ? `${label} — ${name.trim()}` : label;
};

/** One line: ALSTAR / PVDF / RAL 7016 / 0,30 × 1240 mm / 30 GU / 5 tonna */
export const specLine = (c: Config, f: FactoryText) =>
  ['ALSTAR', coatingText(c.coating, c.coatingName, f), c.paint.code, `${formatNumber(c.thickness, f, 2)} × ${c.width} ${f.units.mm}`, `${c.gloss} GU`, `${tonnesText(c.tonnes, f)} ${f.units.tonne}`].join(' / ');

/** Parameters the one-line specification leaves out. */
export const specExtras = (c: Config, f: FactoryText): [string, string][] => {
  const { fields, yes, no } = f.configurator;
  return [
    [fields.use, f.applications.items[applicationIds.indexOf(c.use)].title],
    [fields.alloy, c.alloy],
    [fields.film, `${c.film} ${f.units.micron}`],
    [fields.antiScratch, c.antiScratch ? yes : no],
  ];
};

export const specText = (c: Config, f: FactoryText) =>
  [specLine(c, f), ...[[f.configurator.fields.colour, paintText(c.paint, f)], ...specExtras(c, f)].map(([k, v]) => `${k}: ${v}`)].join('\n');
