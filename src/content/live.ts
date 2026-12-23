// Puts the admin's content (API) in place of the built-in content.
//
// src/content, src/i18n and src/config/site.ts hold the content the site was designed
// with. `applyContent` overwrites those same objects, so every page, meta tag, JSON-LD
// block and llms.txt reads one source and nothing has to know where it came from:
//   - at build time, before the pages are pre-rendered (scripts/prerender.mjs);
//   - in the browser, so an edit in the admin shows without a new build (App.tsx).
//
// A section the API sends empty or broken keeps its built-in content. What the admin does
// not manage (headings, product tables, factory, installation guide, the
// Kazakhstan branch, WhatsApp, the extra figures) always comes from the code.
import { productDot } from '../config/products';
import type { ApiContent } from '../config/api';
import { sameBundled, setApiPicture, type ApiImage } from '../config/images';
import { site, socialLabels, type SocialId } from '../config/site';
import { getDictionary, locales, type Dictionary, type Locale } from '../i18n';
import { articles, type Article } from './articles';
import { certificates, type Certificate } from './certificates';
import { catalog, catalogGroups, type CatalogGroup, type Colour } from './colourCatalog';
import { documents } from './documents';
import { homeCardId } from './newsCards';
import { projects, projectShots, type Project } from './projects';
import { blocksOf } from './richText';

type Writable<T> = { -readonly [K in keyof T]: T[K] };
const write = <T extends object>(target: T, values: Partial<Writable<{ [K in keyof T]: unknown }>>) => Object.assign(target, values);
const replace = <T>(target: readonly T[], items: T[]) => {
  if (items.length) (target as T[]).splice(0, target.length, ...items);
};

const picture = (x: { image: ApiImage['url']; image_info?: ApiImage['info'] }): ApiImage => ({ url: x.image, info: x.image_info });

/** The certificates in the code, whose first pages are in public/docs/. */
const builtInCertificates = new Map(certificates.map((c) => [c.id, c]));

/** `title` in every language; a missing translation shows the Uzbek text. */
function text<K extends string>(row: Record<`${K}_${Locale}`, string>, key: K): Record<Locale, string> {
  const uz = row[`${key}_uz`] ?? '';
  return { uz, ru: row[`${key}_ru`] || uz, en: row[`${key}_en`] || uz };
}

/**
 * Names from ALSTAR (23 Dec) for the projects the admin still calls "Nomsiz" (untitled).
 * A real name typed in the admin replaces them.
 */
const projectNames: Record<string, Record<Locale, string>> = {
  'nomsiz-1': {
    uz: 'Nizomiy nomidagi Toshkent davlat pedagogika universiteti yotoqxonasi',
    ru: 'Общежитие Ташкентского государственного педагогического университета имени Низами',
    en: 'Dormitory of the Nizami Tashkent State Pedagogical University',
  },
  'nomsiz-2': {
    uz: 'Vaziyatlar markazi',
    ru: 'Ситуационный центр',
    en: 'Situation Centre',
  },
};

const sections: { [K in keyof ApiContent]: (data: ApiContent[K]) => void } = {
  site(s) {
    const address = text(s, 'address');
    const social: Partial<Record<SocialId, string>> = {
      instagram: s.instagram,
      telegram: s.telegram,
      facebook: s.facebook,
      youtube: s.youtube,
      linkedin: s.linkedin,
      whatsapp: site.socials.find((x) => x.id === 'whatsapp')?.url,
    };
    const socials = (Object.keys(socialLabels) as SocialId[]).flatMap((id) => {
      const url = social[id];
      return url ? [{ id, label: socialLabels[id], url }] : [];
    });
    write(site, {
      name: s.company_name || site.name,
      legalName: s.legal_name || site.legalName,
      tagline: s.tagline || site.tagline,
      email: s.email || site.email,
      phones: s.phones.length ? s.phones : site.phones,
      foundingYear: s.founding_year || site.foundingYear,
      address: {
        // The admin has one address line; the bare street is only known for the built-in one.
        street: address.uz === site.addressText.uz ? site.address.street : address.uz,
        city: s.city,
        region: s.region,
        postalCode: s.postal_code,
        country: s.country,
      },
      addressText: address,
      geo: s.geo,
      mapUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(s.geo ? `${s.geo.lat},${s.geo.lng}` : address.uz)}`,
      geoRegion: s.geo_region,
      socials,
      // Official profiles for JSON-LD (WhatsApp is a chat link, not a profile).
      sameAs: socials.filter((x) => x.id !== 'whatsapp').map((x) => x.url),
      stats: {
        ...site.stats,
        years: s.stats.years,
        facilityM2: s.stats.facility_m2,
        projects: s.stats.projects,
        team: s.stats.team,
      },
    });
  },

  products(rows) {
    for (const row of rows) {
      setApiPicture(`product-${row.slug}`, picture(row));
      productDot[row.slug] = row.accent;
    }
    for (const l of locales) {
      const items = rows.map((row) => ({
        id: row.slug,
        type: text(row, 'type')[l],
        name: text(row, 'name')[l],
        desc: text(row, 'description')[l],
        spec: text(row, 'spec')[l],
        imageAlt: text(row, 'image_alt')[l] || text(row, 'name')[l],
      }));
      replace(getDictionary(l).products.items, items as Dictionary['products']['items']);
    }
  },

  finishes(rows) {
    const groups = rows.filter((g) => g.variants.length);
    for (const g of groups) {
      catalog[g.slug as CatalogGroup] = g.variants.map((v): Colour => {
        const same = sameBundled(`colours/${v.slug}`, v.image_info);
        return {
          slug: v.slug,
          code: v.code,
          ral: v.ral || undefined,
          kind: v.kind || undefined,
          name: text(v, 'name'),
          image: same ? `${same}.webp` : (v.image ?? null),
        };
      });
    }
    replace(
      catalogGroups,
      groups.map((g) => ({ id: g.slug as CatalogGroup, name: text(g, 'name') })),
    );
  },

  projects(rows) {
    const items = rows.flatMap((row): Project[] => {
      const photos = [row, ...row.images].map(picture).filter((p) => p.url);
      if (row.is_concept || !photos.length) return [];
      photos.forEach((p, i) => setApiPicture(`gallery-${row.slug}-${i + 1}`, p));
      const untitled = row.title_uz.trim().toLowerCase() === 'nomsiz';
      const title = (untitled && projectNames[row.slug]) || text(row, 'title');
      return [{ slug: row.slug, title, finish: text(row, 'finish'), location: row.location, photos: photos.length }];
    });
    replace(projects, items);
  },

  shots(rows) {
    const known = new Set(projects.map((p) => p.slug));
    const items = rows
      .filter((row) => row.image && known.has(row.project))
      .map((row) => {
        const image = setApiPicture(sameBundled('', row.image_info) ?? `shot-${row.id}`, picture(row));
        return { image, project: row.project, ...(row.is_wide && { wide: true as const }) };
      });
    replace(projectShots, items);
  },

  news(rows) {
    const builtIn = new Map(articles.map((a) => [a.slug, a]));
    const items = rows.map((row): Article => {
      const old = builtIn.get(row.slug);
      const title = row.title_uz;
      const body = row.body_uz ?? old?.body ?? '';
      return {
        slug: row.slug,
        category: row.category_uz,
        title,
        excerpt: row.excerpt_uz,
        // The admin has no SEO fields: keep the written ones while their text is unchanged.
        seoTitle: old?.title === title ? old.seoTitle : `${title} | ${site.name}`,
        metaDescription: old?.excerpt === row.excerpt_uz ? old.metaDescription : row.excerpt_uz || title,
        image: setApiPicture(old?.image ?? `article-${row.slug}`, picture(row)),
        imageAlt: row.image_alt_uz || title,
        date: row.published_at.slice(0, 10),
        body: old && JSON.stringify(blocksOf(old.body)) === JSON.stringify(blocksOf(body)) ? old.body : body,
      };
    });
    if (!items.length) return;
    replace(articles, items);
    // The Uzbek cards describe some photos in their own words; keep that while the photo's
    // description in the admin is unchanged.
    const cardAlt = (row: (typeof rows)[number], l: Locale) => {
      const { news } = getDictionary(l);
      const card = [news.feature, ...news.items].find((c) => c.id === homeCardId(row.slug));
      if (l === 'uz' && card && builtIn.get(row.slug)?.imageAlt === row.image_alt_uz) return card.alt;
      return text(row, 'image_alt')[l] || text(row, 'title')[l];
    };
    for (const l of locales) {
      const { news } = getDictionary(l);
      // Home page: the main article and the next three.
      const [feature, ...rest] = rows.slice(0, 4).map((row) => ({
        id: homeCardId(row.slug),
        cat: text(row, 'category')[l],
        title: text(row, 'title')[l],
        alt: cardAlt(row, l),
      }));
      write(news, { feature, items: rest });
    }
  },

  technical(rows) {
    for (const row of rows) setApiPicture(`tech-${row.slug}`, { url: row.icon, info: row.image_info });
    for (const l of locales) {
      replace(
        getDictionary(l).technical.items,
        rows.map((row) => ({ id: row.slug, title: text(row, 'title')[l] })) as Dictionary['technical']['items'],
      );
    }
    // No built-in documents to fall back to: an empty list is a real answer here.
    documents.splice(
      0,
      documents.length,
      ...rows.flatMap((row) =>
        row.documents.map((d) => ({
          id: d.id,
          section: row.slug,
          title: text(d, 'title'),
          language: d.language,
          file: { url: d.file, size: d.file_size },
        })),
      ),
    );
  },

  certificates(rows) {
    const items = rows.map((row): Certificate => {
      const old = builtInCertificates.get(row.slug);
      const samePicture = old && sameBundled(old.image, row.image_info) === old.image;
      // Without an uploaded file the download is page 1: our own copy while the picture is
      // the same one, the admin's picture otherwise.
      const file = row.file
        ? { url: row.file, size: row.file_size }
        : !samePicture && row.image
          ? { url: row.image, size: null }
          : undefined;
      return {
        id: row.slug,
        image: setApiPicture(old?.image ?? `certificate-${row.slug}`, picture(row)),
        pages: row.pages,
        title: text(row, 'title'),
        issuer: text(row, 'issuer'),
        validUntil: row.valid_until ?? '',
        fire: row.is_fire,
        file,
        kind: row.kind,
      };
    });
    replace(certificates, items);
  },

  faq(rows) {
    for (const l of locales) {
      replace(
        getDictionary(l).faq.items,
        rows.map((row) => ({ q: text(row, 'question')[l], a: text(row, 'answer')[l] })) as Dictionary['faq']['items'],
      );
    }
  },
};

let version = 0;
/** Grows with every `applyContent`; use it as a dependency of memoised content. */
export const contentVersion = () => version;

export function applyContent(content: Partial<ApiContent>) {
  for (const key of Object.keys(sections) as (keyof ApiContent)[]) {
    const data = content[key];
    if (!data) continue;
    try {
      (sections[key] as (d: typeof data) => void)(data);
    } catch (error) {
      console.error(`Content API: "${key}" was skipped`, error);
      // A broken answer must not reach production unnoticed at build time.
      if (import.meta.env.SSR) throw error;
    }
  }
  version += 1;
}
