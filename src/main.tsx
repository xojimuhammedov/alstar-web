import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { App } from './App';
import type { ApiContent } from './config/api';
import { applyContent } from './content/live';
import { localeInfo } from './i18n';
import { parseRoute } from './routes';
import { pageMeta } from './seo/head';
import './styles/global.css';
import './styles/factory.css';

// The page was built with admin content that differs from the built-in one: start from
// the same content, or React would not recognise its own markup.
const built = document.getElementById('site-content')?.textContent;
if (built) applyContent(JSON.parse(built) as Partial<ApiContent>);

const { locale, route } = parseRoute(window.location.pathname);
const root = document.getElementById('root')!;
const app = (
  <StrictMode>
    <App locale={locale} route={route} />
  </StrictMode>
);

// The dev template still holds the <!--app-html--> placeholder comment, so look for elements, not nodes.
if (root.firstElementChild) {
  // Production: the page was pre-rendered at build time — attach to it.
  hydrateRoot(root, app);
} else {
  // Dev server: no pre-rendered markup, render from scratch.
  document.documentElement.lang = localeInfo[locale].hreflang;
  document.title = pageMeta(locale, route).title;
  createRoot(root).render(app);
}
