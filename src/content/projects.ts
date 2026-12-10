// Completed ALSTAR projects ("Obyektlar"), supplied by ALSTAR as Editorial
// Gallery sets: 01 = whole building (1600×1000), 02–03 = façade / ACP details (800×490).
// Images: assets-src/gallery-<slug>-{1,2,3}.png → `npm run images`.
//
// More projects can be added from the admin panel (alstar-backend → Loyihalar):
// the projects page loads them from the API after hydration (see useProjects).
import type { ImageName } from '../config/images';
import type { Locale } from '../i18n';

type Text = Record<Locale, string>;

export interface Project {
  slug: string;
  /** TODO(ALSTAR): confirm the official names of the projects marked `nameToConfirm`. */
  title: Text;
  /** What the photos show — finishes / panel colours used. */
  finish: Text;
  nameToConfirm?: boolean;
}

export const projects: Project[] = [
  {
    slug: 'nyuport-g1',
    title: {
      uz: '“Newport” turar-joy majmuasi',
      ru: 'Жилой комплекс «Newport»',
      en: 'Newport residential complex',
    },
    finish: {
      uz: 'G1 — qiyin yonuvchi AKP panellar bilan qoplangan',
      ru: 'Облицовка трудногорючими панелями АКП класса G1',
      en: 'Clad in G1 low-flammability ACP panels',
    },
  },
  {
    // ALSTAR, 2 Dec 17:34–17:35: photo albums of several branches clad by ALSTAR.
    // 10 Dec: replaced with the designer's banners (Bakhtiyor Pozilov, 1600×1000 / 800×490).
    slug: 'oqtepa-lavash',
    title: {
      uz: '“Oqtepa Lavash” filiallari',
      ru: 'Филиалы «Oqtepa Lavash»',
      en: 'Oqtepa Lavash branches',
    },
    finish: {
      uz: 'Qizil va yog‘och teksturali panellar, to‘q kulrang fasad',
      ru: 'Красные панели, панели под дерево и тёмно-серый фасад',
      en: 'Red and wood-grain panels with a dark grey façade',
    },
    nameToConfirm: true,
  },
  {
    // ALSTAR, 2 Dec: a mountain site; photos showed the construction stage.
    // 10 Dec: no finished-building photos exist yet, so the gallery uses the cleanest
    // frames from "altitude 16.06.2026" (Yandex Disk): 01 = DSC00055, 02 = DSC00059,
    // 03 = DSC00054 (top part, above the protective film). Swap for designer banners
    // or finished photos when they arrive.
    slug: 'kumushkon',
    title: {
      uz: 'Kumushkon — tog‘ bag‘ridagi obyekt',
      ru: 'Кумушкан — объект в горах',
      en: 'Kumushkon — a mountain project',
    },
    finish: {
      uz: 'Yog‘och teksturasi va perforatsiyalangan panellar',
      ru: 'Текстура дерева и перфорированные панели',
      en: 'Wood-grain and perforated panels',
    },
  },
  {
    slug: 'ornament',
    title: {
      uz: 'Naqshi go‘zal, fasadi mukammal',
      ru: 'Восточный орнамент — современный фасад',
      en: 'Eastern ornament, modern façade',
    },
    finish: {
      uz: 'Och bej panellar va milliy naqshli qoplama',
      ru: 'Светло-бежевые панели и национальный орнамент',
      en: 'Light beige panels with national ornament',
    },
    // ALSTAR, 2 Dec 17:30: asked for a rhyming title instead of "Milliy naqshli bino";
    // this one is our proposal — waiting for Otabek's OK.
    nameToConfirm: true,
  },
  {
    slug: 'pavilion',
    title: { uz: 'Savdo paviloni', ru: 'Торговый павильон', en: 'Retail pavilion' },
    finish: {
      uz: 'Sariq va antratsit panellar',
      ru: 'Жёлтые и антрацитовые панели',
      en: 'Yellow and anthracite panels',
    },
    nameToConfirm: true,
  },
  {
    // Was "Ofis binosi": photo 01 is Bodomzor, 02–03 another building (ALSTAR, 2 Dec).
    // 10 Dec: all three replaced with the designer's banners (Bakhtiyor Pozilov).
    slug: 'bodomzor',
    title: {
      uz: 'Bodomzordagi ofis binosi',
      ru: 'Офисное здание на Бодомзоре',
      en: 'Office building in Bodomzor',
    },
    finish: {
      uz: 'G1 — qiyin yonuvchi oq va antratsit panellar',
      ru: 'Белые и антрацитовые трудногорючие панели G1',
      en: 'White and anthracite G1 low-flammability panels',
    },
  },
  {
    // 10 Dec: all three replaced with the designer's banners (Bakhtiyor Pozilov, #Turkiston).
    slug: 'turkiston',
    title: {
      uz: 'Turkiston viloyatidagi ofis binosi',
      ru: 'Офисное здание в Туркестанской области',
      en: 'Office building in Turkistan region',
    },
    finish: {
      uz: 'Yog‘och teksturali va kulrang tosh teksturali panellar',
      ru: 'Панели под дерево и серый камень',
      en: 'Wood-grain and grey stone-effect panels',
    },
    nameToConfirm: true,
  },
];

export const galleryImage = (slug: string, n: 1 | 2 | 3) => `gallery-${slug}-${n}` as ImageName;

/**
 * "Obyektlardan lavhalar" — a photo wall of real site photos under the galleries.
 * Picked from ALSTAR's Yandex Disk folders ("alstar dop" → shot-a###,
 * "altitude 16.06.2026" → shot-b###, numbers = DSC file numbers), only frames
 * that are not already used in the galleries above. Portrait 1600×2400; `wide`
 * = landscape 2400×1603, spans two grid columns. Order is chosen so the tiles
 * (18 portrait + 3 wide = 24 cells) fill whole rows at 4, 3 and 2 columns: a wide
 * tile must start on an even cell that is not the last column at 3 or 4 columns.
 */
export const projectShots: { image: ImageName; project: Project['slug']; wide?: true }[] = [
  { image: 'shot-a054', project: 'nyuport-g1' },
  { image: 'shot-a046', project: 'pavilion' },
  { image: 'shot-a010', project: 'bodomzor' },
  { image: 'shot-a065', project: 'nyuport-g1' },
  { image: 'shot-b053', project: 'kumushkon', wide: true },
  { image: 'shot-a019', project: 'turkiston' },
  { image: 'shot-a075', project: 'ornament' },
  { image: 'shot-a047', project: 'pavilion' },
  { image: 'shot-a024', project: 'turkiston' },
  { image: 'shot-b058', project: 'kumushkon', wide: true },
  { image: 'shot-a051', project: 'nyuport-g1' },
  { image: 'shot-a044', project: 'pavilion' },
  { image: 'shot-a026', project: 'turkiston' },
  { image: 'shot-a070', project: 'ornament' },
  { image: 'shot-b056', project: 'kumushkon', wide: true },
  { image: 'shot-a041', project: 'pavilion' },
  { image: 'shot-a061', project: 'nyuport-g1' },
  { image: 'shot-a008', project: 'bodomzor' },
  { image: 'shot-a074', project: 'ornament' },
  { image: 'shot-a043', project: 'pavilion' },
  { image: 'shot-a067', project: 'nyuport-g1' },
];
