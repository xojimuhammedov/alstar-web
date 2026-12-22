// Coating plant page: data shared by the page, the configurator and the order form.
// Texts in three languages: ./factoryText.ts. Source: Otabek's briefs of 16 and
// 22 Dec 2026 (docs/otabek-talablar-16-dekabr.md, docs/otabek-talablar-22-dekabr.md).
//
// TODO(ALSTAR): the limits below and the specification table are a baseline — the plant's
// specialists will confirm them. The designer is choosing original plant photos.
import type { ImageName } from '../config/images';
import type { Locale } from '../i18n';
import { finishes } from './colourCatalog';

/** RAL Classic colours (approximate sRGB values — screens never match a printed RAL card exactly). */
export interface RalColour {
  code: string;
  hex: string;
  /** key in `ralGroups` of the page texts */
  group: 'white' | 'grey' | 'dark' | 'red' | 'blue' | 'green' | 'yellow' | 'brown';
}

export const ralColours: RalColour[] = [
  { code: 'RAL 9016', hex: '#f1f0ea', group: 'white' },
  { code: 'RAL 9010', hex: '#f1ece1', group: 'white' },
  { code: 'RAL 1015', hex: '#e6d2b5', group: 'white' },
  { code: 'RAL 7035', hex: '#cbd0cc', group: 'grey' },
  { code: 'RAL 9006', hex: '#a1a1a0', group: 'grey' },
  { code: 'RAL 7040', hex: '#9da3a6', group: 'grey' },
  { code: 'RAL 9007', hex: '#878581', group: 'grey' },
  { code: 'RAL 7024', hex: '#474a50', group: 'dark' },
  { code: 'RAL 7016', hex: '#383e42', group: 'dark' },
  { code: 'RAL 9005', hex: '#0e0e10', group: 'dark' },
  { code: 'RAL 3020', hex: '#c1121c', group: 'red' },
  { code: 'RAL 3005', hex: '#5e2028', group: 'red' },
  { code: 'RAL 5015', hex: '#2271b3', group: 'blue' },
  { code: 'RAL 5010', hex: '#0e4c92', group: 'blue' },
  { code: 'RAL 6018', hex: '#48a43f', group: 'green' },
  { code: 'RAL 6005', hex: '#0f4336', group: 'green' },
  { code: 'RAL 1021', hex: '#eec900', group: 'yellow' },
  { code: 'RAL 2004', hex: '#e25303', group: 'yellow' },
  { code: 'RAL 8017', hex: '#45302b', group: 'brown' },
  { code: 'RAL 8014', hex: '#4a3526', group: 'brown' },
];

/**
 * Colour and texture categories, with a façade that shows each one in real life.
 * ALSTAR, 2 Dec: only ALSTAR's own façades. Exceptions agreed on 14–15 Dec: there are no
 * ALSTAR objects in metallic or mirror, so those two are the designer's pictures.
 */
export const categories = [
  { id: 'ral', example: 'gallery-nyuport-g1-1' },
  { id: 'matte', example: 'gallery-bodomzor-1' },
  { id: 'glossy', example: 'gallery-oqtepa-lavash-1' },
  { id: 'metallic', example: 'series-metallic' },
  { id: 'wood', example: 'gallery-kumushkon-1' },
  { id: 'marble', example: 'gallery-turkiston-2' },
  { id: 'pearl', example: 'gallery-pavilion-1' },
  { id: 'mirror', example: 'series-mirror' },
  { id: 'custom', example: null },
] as const satisfies readonly { id: string; example: ImageName | null }[];

export type CategoryId = (typeof categories)[number]['id'];

/** A chosen colour or texture. `code` is what goes into the specification. */
export interface Paint {
  cat: CategoryId;
  id: string;
  code: string;
  name: string;
  hex?: string;
  image?: string;
}

export const ralPaint = (c: RalColour): Paint => ({ cat: 'ral', id: c.code, code: c.code, name: c.code, hex: c.hex });
export const ral = (code: string) => ralPaint(ralColours.find((c) => c.code === code)!);

/** Swatches of a category: the RAL chips or the matching part of the colour catalogue. */
export function paintsOf(cat: CategoryId, locale: Locale): Paint[] {
  if (cat === 'ral') return ralColours.map(ralPaint);
  const kind = cat === 'pearl' ? /sparkling/i : cat === 'mirror' ? /mirror/i : null;
  const group = finishes(locale).find((g) => g.slug === (kind ? 'special' : cat));
  return (group?.variants ?? [])
    .filter((v) => v.image && (!kind || kind.test(v.kind)))
    .map((v) => ({ cat, id: v.id, code: v.ral || v.code, name: v.name, image: v.image! }));
}

export const applicationIds = [
  'acp',
  'roller',
  'garage',
  'roofing',
  'ceiling',
  'sandwich',
  'facade',
  'signage',
  'appliance',
  'furniture',
] as const;
export type ApplicationId = (typeof applicationIds)[number];

/** Examples, not the full range (ALSTAR, 22 Dec): the buyer can also name another one or ask for advice. */
export const coatingOptions = ['PE', 'PVDF', 'FEVE', 'custom', 'advice'] as const;
export type CoatingOption = (typeof coatingOptions)[number];
export const alloys = ['AA1100 / 1xxx', '3003'] as const;
export const films = [50, 70] as const;

export const limits = {
  thickness: { min: 0.1, max: 0.6, step: 0.01 },
  width: { min: 1000, max: 1500, step: 10, standard: 1240 },
  gloss: { min: 5, max: 90, step: 5 },
  /** Minimum order and monthly capacity, tonnes. */
  tonnes: { min: 3, max: 500 },
} as const;

export interface Config {
  use: ApplicationId;
  alloy: (typeof alloys)[number];
  thickness: number;
  width: number;
  coating: CoatingOption;
  /** Typed by the buyer; used only when `coating` is "custom". */
  coatingName: string;
  paint: Paint;
  gloss: number;
  film: (typeof films)[number];
  antiScratch: boolean;
  tonnes: number;
}

export const defaultConfig: Config = {
  use: 'acp',
  alloy: 'AA1100 / 1xxx',
  thickness: 0.3,
  width: limits.width.standard,
  coating: 'PVDF',
  coatingName: '',
  paint: ral('RAL 7016'),
  gloss: 30,
  film: 50,
  antiScratch: false,
  tonnes: 5,
};

/** Typical gloss of a category, set when it is chosen; the buyer can still change it. */
export const typicalGloss: Partial<Record<CategoryId, number>> = { matte: 20, glossy: 80, mirror: 90 };

export type Notice = 'alloy' | 'custom' | 'customCoating' | 'volumeLow' | 'volumeHigh' | 'gloss' | 'glossPvdf' | 'outdoorPe';

/** What has to be agreed individually, and advice on the coating. */
export function noticesFor(c: Config): Notice[] {
  const list: Notice[] = [];
  if (c.alloy === '3003') list.push('alloy');
  if (c.paint.cat === 'custom') list.push('custom');
  if (c.coating === 'custom') list.push('customCoating');
  if (c.tonnes < limits.tonnes.min) list.push('volumeLow');
  if (c.tonnes > limits.tonnes.max) list.push('volumeHigh');
  if ((c.paint.cat === 'matte' && c.gloss > 40) || (c.paint.cat === 'glossy' && c.gloss < 60)) list.push('gloss');
  if (c.coating === 'PVDF' && c.gloss > 40) list.push('glossPvdf');
  if (c.coating === 'PE' && (c.use === 'facade' || c.use === 'roofing')) list.push('outdoorPe');
  return list;
}
