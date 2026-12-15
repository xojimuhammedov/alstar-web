/** Home-page news cards → article slugs (article texts exist in Uzbek). */
const slugFor: Record<string, string> = {
  acp: 'alyuminiy-kompozit-panel-nima',
  fire: 'pe-b1-a2-farqi',
  granule: 'b1-granula-ishlab-chiqarish',
  finish: 'fasad-qoplamasi-bino-qiyofasi',
};

/** Cards that come from the API use the article's own slug as their id. */
export const articleSlug = (cardId: string) => slugFor[cardId] ?? cardId;
export const homeCardId = (slug: string) => Object.keys(slugFor).find((id) => slugFor[id] === slug) ?? slug;
