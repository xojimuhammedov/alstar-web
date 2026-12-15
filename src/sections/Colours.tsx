import { useEffect, useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import { Button, delay, Img, SectionHead } from '../components/ui';
import { cardToGroup, finishes, searchColours, type FinishVariant } from '../content/colourCatalog';
import { contentVersion } from '../content/live';
import type { ImageName } from '../config/images';
import { useI18n, type Dictionary, type Locale } from '../i18n';
import { pageHref } from '../routes';

const ALL = 'all';

interface Card {
  id: string;
  name: string;
  sub: string;
  count: number | null;
}

type Variant = FinishVariant & { finishName: string };

const fill = (template: string, values: Record<string, string | number>) =>
  template.replace(/\{(\w+)\}/g, (_, key: string) => String(values[key] ?? ''));

function countLabel(c: Dictionary['colours'], locale: Locale, n: number) {
  let word = c.colourMany;
  if (locale === 'ru') {
    const mod10 = n % 10;
    const mod100 = n % 100;
    if (mod10 === 1 && mod100 !== 11) word = c.colourOne;
    else if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) word = c.colourFew;
  } else if (n === 1) {
    word = c.colourOne;
  }
  return fill(c.countTemplate, { n, word });
}

/** A finish card drawn as a standing panel with a floor reflection. */
function PanelImage({ card, alt }: { card: Card; alt: string }) {
  const img = (decorative: boolean) => (
    <Img
      name={`finish-${card.id}` as ImageName}
      alt={decorative ? '' : alt}
      sizes="(max-width: 760px) 50vw, (max-width: 1100px) 45vw, 300px"
    />
  );
  return (
    <>
      <span className="finish-panel">{img(false)}</span>
      <span className="finish-reflection" aria-hidden="true">
        <span className="finish-panel">{img(true)}</span>
      </span>
    </>
  );
}

function SwatchGrid({
  items,
  showFinish,
  altSuffix,
}: {
  items: Variant[];
  showFinish: boolean;
  altSuffix: string;
}) {
  return (
    <ul className="swatch-grid" role="list">
      {items.map((v) => (
        <li className="swatch" key={v.id}>
          <div className="swatch-img">
            {v.image && (
              <img src={v.image} alt={`${v.code} ${v.name} ${altSuffix}`} width={911} height={502} loading="lazy" decoding="async" />
            )}
          </div>
          <span className="swatch-code">{v.code}</span>
          <span className="swatch-name">{v.name}</span>
          <span className="swatch-meta">{[v.ral || v.kind, showFinish ? v.finishName : ''].filter(Boolean).join(' · ')}</span>
        </li>
      ))}
    </ul>
  );
}

/**
 * Home-page colour section: finish cards that open the catalogue page (/ranglar/).
 * The nine cards are fixed design; the catalogue only supplies the colour counts.
 */
export function Colours() {
  const { t, locale } = useI18n();
  const c = t.colours;
  const groups = finishes(locale);
  const page = pageHref(locale, { page: 'colours' });
  /** Which catalogue filter a finish card opens (mirror, sparkling and brush share one group). */
  const target = (cardId: string) => cardToGroup[cardId] ?? ALL;
  const groupCount = (id: string) => groups.find((f) => f.slug === id)?.variants.length ?? null;

  const cards: Card[] = c.items.map((i) => {
    const group = cardToGroup[i.id];
    return {
      id: i.id,
      name: i.name,
      sub: i.sub,
      // Mirror, sparkling and brush share one catalog page, so their cards show no count of their own.
      count: group && group !== 'special' ? groupCount(group) : null,
    };
  });

  return (
    <section className="section finishes" id="colours" aria-labelledby="colours-title">
      <div className="container">
        <SectionHead index="03" title={c.title} titleId="colours-title" intro={c.copy}>
          <Button href={page}>{c.cta}</Button>
        </SectionHead>

        <ul className="finish-grid" role="list">
          {cards.map((card, i) => {
            const to = target(card.id);
            return (
              <li className="reveal" style={delay((i % 4) * 70)} key={card.id}>
                <a className="finish-card" href={to === ALL ? page : `${page}#${to}`} aria-label={fill(c.open, { name: card.name })}>
                  <PanelImage card={card} alt={`${card.name} ${c.altSuffix}`} />
                  <span className="finish-label">
                    <span className="finish-name">{card.name}</span>
                    {card.sub && <span className="finish-sub">{card.sub}</span>}
                    {card.count != null && <span className="finish-count">{countLabel(c, locale, card.count)}</span>}
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

/**
 * The full colour catalogue (page /ranglar/): filter chips, search and every swatch.
 * "#<group>" in the URL selects a group, so home-page cards can link straight to one.
 */
export function ColourCatalog() {
  const { t, locale } = useI18n();
  const c = t.colours;
  const [filter, setFilter] = useState(ALL);
  const [query, setQuery] = useState('');
  const version = contentVersion();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const groups = useMemo(() => finishes(locale), [locale, version]);

  // Pick the group from the URL hash (and keep following it on back/forward).
  useEffect(() => {
    const fromHash = () => {
      const id = decodeURIComponent(window.location.hash.slice(1));
      setFilter(groups.some((g) => g.slug === id) ? id : ALL);
    };
    fromHash();
    window.addEventListener('hashchange', fromHash);
    return () => window.removeEventListener('hashchange', fromHash);
    // groups changes identity on every render; its slugs are what matter.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [groups.map((g) => g.slug).join()]);

  const choose = (id: string) => {
    setFilter(id);
    window.history.replaceState(null, '', id === ALL ? window.location.pathname : `#${id}`);
  };

  const variants: Variant[] = useMemo(
    () => groups.flatMap((f) => f.variants.map((v) => ({ ...v, finishName: f.name }))),
    [groups],
  );

  const found = query.trim() ? searchColours(query) : null;
  const filtered = variants.filter((v) => (filter === ALL || v.finish === filter) && (!found || found.has(v.id)));
  /** "All" without a search: every colour, group by group as in the printed catalog. */
  const grouped = filter === ALL && !query.trim();

  const chips = [{ id: ALL, name: c.all, count: variants.length }, ...groups.map((f) => ({ id: f.slug, name: f.name, count: f.variants.length }))];

  return (
    <div className="finish-catalog is-page" id="colour-catalog">
      <div className="catalog-head">
        <div className="chip-row" role="group" aria-label={c.filterLabel}>
          {chips.map((chip) => (
            <button type="button" key={chip.id} className="chip" aria-pressed={filter === chip.id} onClick={() => choose(chip.id)}>
              {chip.name}
              <span className="n">{chip.count}</span>
            </button>
          ))}
        </div>
        <label className="catalog-search">
          <Search size={16} aria-hidden="true" />
          <span className="sr-only">{c.search}</span>
          <input
            type="search"
            value={query}
            placeholder={c.search}
            onChange={(e) => setQuery(e.target.value)}
            autoComplete="off"
            spellCheck={false}
          />
          {query && (
            <button type="button" className="catalog-clear" onClick={() => setQuery('')} aria-label={c.clear}>
              <X size={14} aria-hidden="true" />
            </button>
          )}
        </label>
      </div>

      <p className="sr-only" aria-live="polite">
        {countLabel(c, locale, filtered.length)}
      </p>

      {filtered.length === 0 ? (
        <p className="catalog-status">{c.empty}</p>
      ) : grouped ? (
        groups.map((f) => (
          <section className="catalog-group" key={f.slug} aria-label={f.name}>
            <h2 className="catalog-group-title">
              {f.name}
              <span className="n">{countLabel(c, locale, f.variants.length)}</span>
            </h2>
            <SwatchGrid items={variants.filter((v) => v.finish === f.slug)} showFinish={false} altSuffix={c.altSuffix} />
          </section>
        ))
      ) : (
        <SwatchGrid items={filtered} showFinish={filter === ALL} altSuffix={c.altSuffix} />
      )}
    </div>
  );
}
