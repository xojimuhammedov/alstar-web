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
    title: { uz: 'Nyuport — G1', ru: 'Ньюпорт — Г1', en: 'Newport — G1' },
    finish: {
      uz: 'Och kulrang va antratsit panellar',
      ru: 'Светло-серые и антрацитовые панели',
      en: 'Light grey and anthracite panels',
    },
  },
  {
    slug: 'kumushkon',
    title: { uz: 'Kumushkon obyekti', ru: 'Объект в Кумушкане', en: 'Kumushkon project' },
    finish: {
      uz: 'Yog‘och teksturasi va perforatsiyalangan panellar',
      ru: 'Текстура дерева и перфорированные панели',
      en: 'Wood-grain and perforated panels',
    },
  },
  {
    slug: 'ornament',
    title: { uz: 'Milliy naqshli bino', ru: 'Здание с национальным орнаментом', en: 'Building with national ornament' },
    finish: {
      uz: 'Och bej panellar va naqshli qoplama',
      ru: 'Светло-бежевые панели и орнамент',
      en: 'Light beige panels with ornament',
    },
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
    slug: 'glass-office',
    title: { uz: 'Ofis binosi', ru: 'Офисное здание', en: 'Office building' },
    finish: {
      uz: 'Oq, antratsit va yog‘och teksturali panellar',
      ru: 'Белые, антрацитовые и «под дерево» панели',
      en: 'White, anthracite and wood-grain panels',
    },
    nameToConfirm: true,
  },
  {
    slug: 'white-tower',
    title: { uz: 'Ko‘p qavatli bino', ru: 'Многоэтажное здание', en: 'Multi-storey building' },
    finish: {
      uz: 'Oq panellar va shisha fasad',
      ru: 'Белые панели и стеклянный фасад',
      en: 'White panels and glazed façade',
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
  { image: 'shot-a010', project: 'glass-office' },
  { image: 'shot-a065', project: 'nyuport-g1' },
  { image: 'shot-b053', project: 'kumushkon', wide: true },
  { image: 'shot-a019', project: 'glass-office' },
  { image: 'shot-a075', project: 'ornament' },
  { image: 'shot-a047', project: 'pavilion' },
  { image: 'shot-a024', project: 'glass-office' },
  { image: 'shot-b058', project: 'kumushkon', wide: true },
  { image: 'shot-a051', project: 'nyuport-g1' },
  { image: 'shot-a044', project: 'pavilion' },
  { image: 'shot-a026', project: 'glass-office' },
  { image: 'shot-a070', project: 'ornament' },
  { image: 'shot-b056', project: 'kumushkon', wide: true },
  { image: 'shot-a041', project: 'pavilion' },
  { image: 'shot-a061', project: 'nyuport-g1' },
  { image: 'shot-a008', project: 'glass-office' },
  { image: 'shot-a074', project: 'ornament' },
  { image: 'shot-a043', project: 'pavilion' },
  { image: 'shot-a067', project: 'nyuport-g1' },
];
