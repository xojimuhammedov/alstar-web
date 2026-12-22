// Static site generation: renders every locale to its own HTML file so search
// engines and AI crawlers receive complete content and meta tags without
// running JavaScript. Also writes sitemap.xml, robots.txt and llms.txt.
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const serverEntry = path.join(root, 'dist-server/entry-server.js');

const { API_URL, applyContent, fetchContent, render, locales, localePath, localeInfo, defaultLocale, getDictionary, site, allRoutes, routePath } = await import(
  pathToFileURL(serverEntry).href
);

const template = await readFile(path.join(dist, 'index.html'), 'utf8');
const today = new Date().toISOString().slice(0, 10);

// 0. Content from the admin (VITE_API_URL). A build that cannot reach the API fails on
// purpose: falling back to the built-in content would undo every edit on the live site,
// while a failed build leaves the previous version online.
const builtIn = new Map();
let content = null;
if (API_URL) {
  for (const { locale, route } of allRoutes()) builtIn.set(routePath(locale, route), render(locale, route).html);
  for (let attempt = 1; !content; attempt++) {
    try {
      content = await fetchContent(AbortSignal.timeout(30_000));
    } catch (error) {
      if (attempt === 4) throw new Error(`Content API is not reachable (${API_URL}); build without VITE_API_URL to use the built-in content.`, { cause: error });
      await new Promise((done) => setTimeout(done, attempt * 3000));
    }
  }
  applyContent(content);
  console.log(`✓ content from ${API_URL}`);
}

/** The content a page was rendered with, for hydration — only where it differs from the code. */
function contentScript(url, route, html) {
  if (!content || builtIn.get(url) === html) return '';
  // Article texts are long: a page carries only its own.
  const news = content.news.map(({ body_uz, body_ru, body_en, ...rest }) => (rest.slug === route.slug ? { ...rest, body_uz } : rest));
  const json = JSON.stringify({ ...content, news }).replace(/</g, '\\u003c');
  return `\n    <script type="application/json" id="site-content">${json}</script>`;
}

// 1. One HTML file per page and locale: /, /ru/, /loyihalar/, /maqolalar/<slug>/, …
const pages = allRoutes();
for (const { locale, route } of pages) {
  const { lang, head, html } = render(locale, route);
  const url = routePath(locale, route);
  // Functions: admin text may contain "$&", which a replacement string would expand.
  const page = template
    .replace('<!--app-lang-->', lang)
    .replace('<!--app-head-->', () => head + contentScript(url, route, html))
    .replace('<!--app-html-->', () => html);
  const dir = path.join(dist, url);
  await mkdir(dir, { recursive: true });
  await writeFile(path.join(dir, 'index.html'), page);
  console.log(`✓ ${url}index.html (${lang})`);
}

// 404.html: GitHub Pages serves it for unknown addresses. It renders in the browser, so an
// article published in the admin opens even before the next build creates its page.
if (API_URL) {
  const shell = template
    .replace('<!--app-lang-->', localeInfo[defaultLocale].hreflang)
    .replace('<!--app-head-->', `<title>${site.name}</title>\n    <meta name="robots" content="noindex">`)
    .replace('<!--app-html-->', '');
  await writeFile(path.join(dist, '404.html'), shell);
  console.log('✓ 404.html');
}

// 2. sitemap.xml with hreflang alternates (only between languages a page exists in)
const key = (route) => JSON.stringify(route);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${pages
  .map(({ locale, route }) => {
    const langs = pages.filter((p) => key(p.route) === key(route)).map((p) => p.locale);
    const alternates =
      langs.length > 1
        ? langs
            .map((l) => `    <xhtml:link rel="alternate" hreflang="${localeInfo[l].hreflang}" href="${site.url}${routePath(l, route)}"/>`)
            .concat(`    <xhtml:link rel="alternate" hreflang="x-default" href="${site.url}${routePath(defaultLocale, route)}"/>`)
            .join('\n') + '\n'
        : '';
    const home = route.page === 'home';
    return `  <url>
    <loc>${site.url}${routePath(locale, route)}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${home || route.page === 'articles' ? 'weekly' : 'monthly'}</changefreq>
    <priority>${home ? (locale === defaultLocale ? '1.0' : '0.9') : '0.7'}</priority>
${alternates}  </url>`;
  })
  .join('\n')}
</urlset>
`;
await writeFile(path.join(dist, 'sitemap.xml'), sitemap);
console.log('✓ sitemap.xml');

// 3. robots.txt — AI crawlers are allowed explicitly (GEO): being readable by
// ChatGPT, Claude, Perplexity and Gemini lets them cite ALSTAR in answers.
const aiBots = ['GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-SearchBot', 'PerplexityBot', 'Google-Extended', 'Applebot-Extended', 'YandexBot'];
const robots = process.env.VITE_NOINDEX === '1' ? `User-agent: *\nDisallow: /\n` : `User-agent: *
Allow: /

${aiBots.map((b) => `User-agent: ${b}\nAllow: /`).join('\n\n')}

Sitemap: ${site.url}/sitemap.xml
`;
await writeFile(path.join(dist, 'robots.txt'), robots);
console.log('✓ robots.txt');

// 4. llms.txt (https://llmstxt.org) — a plain-language brief for AI assistants.
const en = getDictionary('en');
const llms = `# ${site.name}

> ${en.meta.description}

${site.name} has manufactured aluminium composite panels (ACP, also known as "alucobond") in Uzbekistan since ${site.foundingYear}.${site.stats.facilityM2 ? ` Production facility: ${site.stats.facilityM2.toLocaleString('en-US')} m².` : ''}${site.stats.projects ? ` Projects completed: ${site.stats.projects.toLocaleString('en-US')}.` : ''}${site.stats.team ? ` Team: ${site.stats.team}+ people.` : ''}

## Products

${en.products.items.map((p) => `- **${p.name}** (${p.type}): ${p.desc} ${p.spec}.`).join('\n')}

## Finishes

${en.colours.items.map((c) => c.name).join(', ')}.

## Frequently asked questions

${en.faq.items.map((f) => `### ${f.q}\n\n${f.a}`).join('\n\n')}

## Contact

- Phone: ${site.phones.join(', ')}
- Email: ${site.email}
- Website: ${site.url}

## Pages

${locales.map((l) => `- [${localeInfo[l].name}](${site.url}${localePath(l)})`).join('\n')}
- [Products and specification](${site.url}${routePath('en', { page: 'products' })})
- [Colour catalogue](${site.url}${routePath('en', { page: 'colours' })})
- [Technical center](${site.url}${routePath('en', { page: 'technical' })})
- [Installation guide (Uzbek)](${site.url}${routePath('uz', { page: 'installation' })})
- [Projects](${site.url}${routePath('en', { page: 'projects' })})
- [Prepainted aluminium coil: custom colours, paints and coatings (PE, PVDF, FEVE and others), wholesale](${site.url}${routePath('en', { page: 'factory' })})
- [Articles (Uzbek)](${site.url}${routePath('uz', { page: 'articles' })})
`;
await writeFile(path.join(dist, 'llms.txt'), llms);
console.log('✓ llms.txt');

await rm(path.join(root, 'dist-server'), { recursive: true, force: true });
