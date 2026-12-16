// Content API (alstar-backend, Django): `GET /api/content/` returns everything the admin
// manages, in all three languages. src/content/live.ts puts it in place of the built-in
// content, both at build time (scripts/prerender.mjs) and in the browser.
import type { ApiImage } from './images';

const fromEnv = (import.meta.env.VITE_API_URL as string | undefined)?.trim().replace(/\/$/, '');

/** Empty string = no API configured: the site shows its built-in content. */
export const API_URL = fromEnv ?? (import.meta.env.DEV ? 'http://localhost:8000' : '');

type Image = { image: ApiImage['url']; image_info?: ApiImage['info'] };
/** `name` → `name_uz`, `name_ru`, `name_en`. */
type Translated<K extends string> = Record<`${K}_${'uz' | 'ru' | 'en'}`, string>;

export interface ApiContent {
  site: {
    company_name: string;
    legal_name: string;
    tagline: string;
    email: string;
    phones: string[];
    founding_year: number;
    city: string;
    region: string;
    postal_code: string;
    country: string;
    geo_region: string;
    geo: { lat: number; lng: number } | null;
    stats: { years: number | null; facility_m2: number | null; projects: number | null; team: number | null };
    instagram: string;
    telegram: string;
    facebook: string;
    youtube: string;
    linkedin: string;
  } & Translated<'address'>;
  products: (Image & { slug: string; accent: string } & Translated<'name' | 'type' | 'description' | 'spec' | 'image_alt'>)[];
  finishes: ({
    slug: string;
    variants: (Image & { slug: string; code: string; ral: string; kind: string } & Translated<'name'>)[];
  } & Translated<'name'>)[];
  projects: (Image & { slug: string; location: string; is_concept: boolean; images: Image[] } & Translated<'title' | 'finish'>)[];
  shots: (Image & { id: string; project: string; is_wide: boolean })[];
  news: (Image & { slug: string; published_at: string } & Translated<'category' | 'title' | 'excerpt' | 'image_alt'> &
    Partial<Translated<'body'>>)[];
  technical: ({
    slug: string;
    icon: string | null;
    image_info?: ApiImage['info'];
    documents: ({ id: string; file: string; file_size: number | null; language: string } & Translated<'title'>)[];
  } & Translated<'title'>)[];
  /** Only current ones: the backend leaves out expired certificates. */
  certificates: (Image & {
    slug: string;
    kind: 'certificate' | 'document' | 'patent';
    file: string | null;
    file_size: number | null;
    pages: number;
    valid_until: string | null;
    is_fire: boolean;
  } & Translated<'title' | 'issuer'>)[];
  faq: Translated<'question' | 'answer'>[];
}

export async function fetchContent(signal?: AbortSignal): Promise<ApiContent> {
  const res = await fetch(`${API_URL}/api/content/`, { signal, headers: { Accept: 'application/json' } });
  if (!res.ok) throw new Error(`${res.url}: ${res.status} ${res.statusText}`);
  return (await res.json()) as ApiContent;
}

/** A request from the contact form (`POST /api/leads/`). Product and finish are slugs. */
export interface Lead {
  type: 'general' | 'quote' | 'sample' | 'technical';
  name: string;
  phone: string;
  email?: string;
  company?: string;
  product?: string;
  finish?: string;
  area_m2?: string;
  message?: string;
  language: string;
  page_url: string;
  /** Honeypot: people never see this field. */
  website?: string;
}

export type LeadResult =
  | { ok: true }
  /** `fields`: names of the rejected fields (the server's own texts are Uzbek only). */
  | { ok: false; reason: 'invalid' | 'limit' | 'failed'; fields: string[] };

export async function sendLead(lead: Lead): Promise<LeadResult> {
  try {
    const res = await fetch(`${API_URL}/api/leads/`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(lead),
      signal: AbortSignal.timeout(20_000),
    });
    if (res.ok) return { ok: true };
    if (res.status === 429) return { ok: false, reason: 'limit', fields: [] };
    if (res.status === 400) return { ok: false, reason: 'invalid', fields: Object.keys((await res.json()) as object) };
  } catch (error) {
    console.warn('The request was not sent.', error);
  }
  return { ok: false, reason: 'failed', fields: [] };
}
