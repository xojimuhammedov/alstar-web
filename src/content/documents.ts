// Files uploaded in the admin ("Texnik markaz" → hujjatlar): the catalogue, datasheets,
// instructions… They exist only in the API, so without one the list stays empty.
import type { Locale } from '../i18n';

export interface DocumentFile {
  url: string;
  /** Bytes; null when unknown. */
  size: number | null;
}

export interface TechnicalDocument {
  id: string;
  /** Technical-center section: datasheets, installation, certificates, fire, downloads. */
  section: string;
  title: Record<Locale, string>;
  /** Language of the file itself ('' = any). */
  language: string;
  file: DocumentFile;
}

export const documents: TechnicalDocument[] = [];

const units: Record<Locale, { kb: string; mb: string }> = {
  uz: { kb: 'KB', mb: 'MB' },
  ru: { kb: 'КБ', mb: 'МБ' },
  en: { kb: 'KB', mb: 'MB' },
};

/** "PDF · 7,3 MB" */
export function fileMeta({ url, size }: DocumentFile, locale: Locale): string {
  const type = /\.(\w+)$/.exec(url)?.[1].toUpperCase() ?? '';
  if (!size) return type;
  const { kb, mb } = units[locale];
  const megabytes = (size / 1e6).toFixed(1);
  const text = size < 1e6 ? `${Math.max(1, Math.round(size / 1e3))} ${kb}` : `${locale === 'en' ? megabytes : megabytes.replace('.', ',')} ${mb}`;
  return [type, text].filter(Boolean).join(' · ');
}
