// Certificates & patents shown in the certificate carousel. Source PDFs were sent
// by ALSTAR (chief accountant's list, 20 Nov 2026). Rules from ALSTAR:
//  - the fire-safety B1 certificate is the main (first) slide;
//  - expired documents are NOT shown (ISO 9001 2024 → expired 12.07.2026,
//    B1/A2 test protocol 2024 → expired 29.11.2024);
//  - trademark patents go at the end.
// With an API the admin's "Sertifikatlar" replaces this list (src/content/live.ts) and the
// backend leaves out expired ones by itself; this list is the fallback and the seed.
// Images: assets-src/cert-NN.png (first page of each PDF) → `npm run images`.
import type { ImageName } from '../config/images';
import type { Locale } from '../i18n';
import type { DocumentFile } from './documents';

type Text = Record<Locale, string>;


export interface Certificate {
  id: string;
  image: ImageName;
  /** Page count of the source document, for the "page 1 of N" hint. */
  pages: number;
  title: Text;
  issuer: Text;
  /** Last valid day, ISO date as printed on the document ('' = no term). */
  validUntil: string;
  /** Also listed under "Fire-safety documents" in the Technical center. */
  fire: boolean;
  /** Uploaded in the admin: the whole document. Built-in ones offer page 1 from public/docs/. */
  file?: DocumentFile;
  kind: 'certificate' | 'document' | 'patent';
}

const until: Record<Locale, (date: string) => string> = {
  uz: (date) => `${date}-yilgacha`,
  ru: (date) => `до ${date}`,
  en: (date) => `valid to ${date}`,
};

/** "29.08.2029-yilgacha"; '' for a document without a term. */
export const validity = (c: Certificate, locale: Locale) =>
  c.validUntil && until[locale](c.validUntil.split('-').reverse().join('.'));

export const certificates: Certificate[] = [
  {
    id: 'fire-b1',
    image: 'cert-01',
    pages: 3,
    kind: 'certificate',
    // TODO(ALSTAR): the protocol says "valid until 11.03.2026" — send the renewed one.
    title: {
      uz: 'Yong‘in xavfsizligi — FR B1',
      ru: 'Пожарная безопасность — FR B1',
      en: 'Fire safety — FR B1',
    },
    issuer: {
      uz: 'FVV Yong‘in xavfsizligi ilmiy-tadqiqot instituti · sinov bayonnomasi № 64',
      ru: 'НИИ пожарной безопасности МЧС РУз · протокол испытания № 64',
      en: 'Fire Safety Research Institute, Ministry of Emergencies · test report No. 64',
    },
    validUntil: '2026-03-11',
    fire: true,
  },
  {
    id: 'fire-ng-ru',
    image: 'cert-02',
    pages: 1,
    kind: 'certificate',
    title: {
      uz: 'Yonmaslik sertifikati (NG)',
      ru: 'Сертификат пожарной безопасности (НГ)',
      en: 'Non-combustibility certificate (NG)',
    },
    issuer: {
      uz: 'Rossiya, GOST R 57270-2016 · № ROSS RU.32079.04SPB1.OS14.59713',
      ru: 'Россия, ГОСТ Р 57270-2016 · № РОСС RU.32079.04СПБ1.ОС14.59713',
      en: 'Russia, GOST R 57270-2016 · No. ROSS RU.32079.04SPB1.OS14.59713',
    },
    validUntil: '2029-08-29',
    fire: true,
  },
  {
    id: 'conformity',
    image: 'cert-03',
    pages: 3,
    kind: 'certificate',
    title: { uz: 'Muvofiqlik sertifikati', ru: 'Сертификат соответствия', en: 'Certificate of conformity' },
    issuer: {
      uz: 'O‘zbekiston milliy sertifikatlashtirish tizimi · № UZ.SMT-01-0098-29657',
      ru: 'Национальная система сертификации РУз · № UZ.SMT-01-0098-29657',
      en: 'National Certification System of Uzbekistan · No. UZ.SMT-01-0098-29657',
    },
    validUntil: '2029-05-13',
    fire: false,
  },
  {
    id: 'iso-9001',
    image: 'cert-04',
    pages: 11,
    kind: 'certificate',
    title: { uz: 'ISO 9001:2015', ru: 'ISO 9001:2015', en: 'ISO 9001:2015' },
    issuer: {
      uz: 'Sifat menejmenti tizimi · ASTRAIA Certification',
      ru: 'Система менеджмента качества · ASTRAIA Certification',
      en: 'Quality management system · ASTRAIA Certification',
    },
    // Issued until 12.07.2029, but each year counts only with that year's sticker; the
    // scan has the 2026–2027 one.
    validUntil: '2027-06-02',
    fire: false,
  },
  {
    id: 'standard',
    image: 'cert-05',
    pages: 23,
    kind: 'document',
    title: { uz: 'Tashkilot standarti', ru: 'Стандарт организации', en: 'Company standard' },
    issuer: {
      uz: 'Ts 24390170-001:2023 · Alyuminiy kompozit panellar. Texnik shartlar',
      ru: 'Ts 24390170-001:2023 · Панели алюминиевые композитные. ТУ',
      en: 'Ts 24390170-001:2023 · Aluminium composite panels. Specifications',
    },
    validUntil: '',
    fire: false,
  },
  {
    id: 'registration-2025',
    image: 'cert-06',
    pages: 1,
    kind: 'document',
    title: {
      uz: 'Davlat ro‘yxatidan o‘tganlik guvohnomasi',
      ru: 'Свидетельство о государственной регистрации',
      en: 'State registration certificate',
    },
    issuer: { uz: '«GOLDEN HAPPINESS» MChJ · 2025', ru: 'ООО «GOLDEN HAPPINESS» · 2025', en: 'GOLDEN HAPPINESS LLC · 2025' },
    validUntil: '',
    fire: false,
  },
  {
    id: 'registration',
    image: 'cert-07',
    pages: 1,
    kind: 'document',
    title: {
      uz: 'Davlat ro‘yxatidan o‘tganlik guvohnomasi',
      ru: 'Свидетельство о государственной регистрации',
      en: 'State registration certificate',
    },
    issuer: {
      uz: '«GOLDEN HAPPINESS» MChJ · Uchtepa tumani',
      ru: 'ООО «GOLDEN HAPPINESS» · Учтепинский район',
      en: 'GOLDEN HAPPINESS LLC · Uchtepa district',
    },
    validUntil: '',
    fire: false,
  },
  {
    id: 'trademark-alstar',
    image: 'cert-08',
    pages: 6,
    kind: 'patent',
    title: { uz: 'Tovar belgisi guvohnomasi', ru: 'Свидетельство на товарный знак', en: 'Trademark certificate' },
    issuer: {
      uz: 'O‘zbekiston Adliya vazirligi · № MGU 45892',
      ru: 'Министерство юстиции РУз · № MGU 45892',
      en: 'Ministry of Justice of Uzbekistan · No. MGU 45892',
    },
    validUntil: '2031-09-27',
    fire: false,
  },
  {
    id: 'trademark-45639',
    image: 'cert-09',
    pages: 3,
    kind: 'patent',
    title: { uz: 'Tovar belgisi guvohnomasi', ru: 'Свидетельство на товарный знак', en: 'Trademark certificate' },
    issuer: {
      uz: 'O‘zbekiston Adliya vazirligi · № MGU 45639',
      ru: 'Министерство юстиции РУз · № MGU 45639',
      en: 'Ministry of Justice of Uzbekistan · No. MGU 45639',
    },
    validUntil: '2031-10-14',
    fire: false,
  },
  {
    id: 'trademark-45642',
    image: 'cert-10',
    pages: 3,
    kind: 'patent',
    title: { uz: 'Tovar belgisi guvohnomasi', ru: 'Свидетельство на товарный знак', en: 'Trademark certificate' },
    issuer: {
      uz: 'O‘zbekiston Adliya vazirligi · № MGU 45642',
      ru: 'Министерство юстиции РУз · № MGU 45642',
      en: 'Ministry of Justice of Uzbekistan · No. MGU 45642',
    },
    validUntil: '2031-10-14',
    fire: false,
  },
];
