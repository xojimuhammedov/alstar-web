// Article bodies come in two forms: the site's own markup (src/content/articles.ts) and
// the HTML of the admin's editor. Both become the same blocks, so they render the same;
// unknown tags and attributes are dropped, so the HTML never reaches the page as is.

export type Inline = string | { tag: 'strong' | 'em' | 'u' | 'del' | 'a'; href?: string; children: Inline[] } | { tag: 'br' };
export type Block =
  | { tag: 'h2'; children: Inline[] }
  | { tag: 'p' | 'h3' | 'h4' | 'blockquote'; children: Inline[] }
  | { tag: 'ul' | 'ol'; items: Inline[][] };

/** Blank-line separated paragraphs, "## " sub-headings, "- " lists, **bold**. */
function parseMarkup(body: string): Block[] {
  const inline = (text: string): Inline[] =>
    text
      .split(/(\*\*[^*]+\*\*)/g)
      .filter(Boolean)
      .map((part) => (/^\*\*[^*]+\*\*$/.test(part) ? { tag: 'strong', children: [part.slice(2, -2)] } : part));
  return body.split(/\n{2,}/).map((block): Block => {
    if (block.startsWith('## ')) return { tag: 'h2', children: [block.slice(3)] };
    const lines = block.split('\n');
    if (lines.every((line) => line.startsWith('- '))) return { tag: 'ul', items: lines.map((line) => inline(line.slice(2))) };
    return { tag: 'p', children: inline(block) };
  });
}

interface Node {
  tag: string;
  href?: string;
  children: (Node | string)[];
}

const entities: Record<string, string> = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' };
const decode = (text: string) =>
  text.replace(/&(#x[\da-f]+|#\d+|[a-z]+);/gi, (all, code: string) => {
    if (code[0] !== '#') return entities[code.toLowerCase()] ?? all;
    const n = /^#x/i.test(code) ? parseInt(code.slice(2), 16) : Number(code.slice(1));
    return n > 0 && n <= 0x10ffff ? String.fromCodePoint(n) : '';
  });

const voidTags = new Set(['br', 'img', 'hr', 'input', 'meta', 'link', 'source', 'wbr']);

/** Small HTML reader: the same code has to run in Node (build) and in the browser. */
function parseTree(html: string): Node {
  const root: Node = { tag: 'root', children: [] };
  const stack = [root];
  const clean = html.replace(/<!--[\s\S]*?-->/g, '').replace(/<(script|style)\b[\s\S]*?<\/\1\s*>/gi, '');
  for (const [, close, name, attrs, text] of clean.matchAll(/<(\/?)([a-z][a-z0-9]*)((?:"[^"]*"|'[^']*'|[^>"'])*)>|([^<]+|<)/gi)) {
    const top = stack[stack.length - 1];
    if (text !== undefined) {
      top.children.push(decode(text));
      continue;
    }
    const tag = name.toLowerCase();
    if (close) {
      const at = stack.map((n) => n.tag).lastIndexOf(tag);
      if (at > 0) stack.length = at;
      continue;
    }
    const href = tag === 'a' ? /\bhref\s*=\s*(?:"([^"]*)"|'([^']*)')/i.exec(attrs) : null;
    const node: Node = { tag, href: href ? decode(href[1] ?? href[2]).trim() : undefined, children: [] };
    top.children.push(node);
    if (!voidTags.has(tag)) stack.push(node);
  }
  return root;
}

const inlineTags: Record<string, 'strong' | 'em' | 'u' | 'del'> = { strong: 'strong', b: 'strong', em: 'em', i: 'em', u: 'u', del: 'del', s: 'del' };
const headings: Record<string, 'h2' | 'h3' | 'h4'> = { h1: 'h2', h2: 'h2', h3: 'h3', h4: 'h4', h5: 'h4', h6: 'h4' };
const blockTags = new Set(['div', 'p', 'ul', 'ol', 'li', 'blockquote', 'pre', 'table', 'tr', 'figure', 'section', 'article', ...Object.keys(headings)]);
const safeHref = (href?: string) => (href && /^(https?:\/\/|mailto:|tel:|\/(?!\/)|#)/i.test(href) ? href : undefined);

function toInline(children: Node['children']): Inline[] {
  const out: Inline[] = [];
  for (const child of children) {
    if (typeof child === 'string') {
      const text = child.replace(/[ \t\r\n]+/g, ' ');
      const last = out.length - 1;
      if (typeof out[last] === 'string') out[last] += text;
      else if (text) out.push(text);
    } else if (child.tag === 'br') out.push({ tag: 'br' });
    else if (inlineTags[child.tag]) out.push({ tag: inlineTags[child.tag], children: toInline(child.children) });
    else if (child.tag === 'a' && safeHref(child.href)) out.push({ tag: 'a', href: safeHref(child.href), children: toInline(child.children) });
    else out.push(...toInline(child.children));
  }
  return out;
}

const isBr = (n: Inline | undefined) => typeof n === 'object' && n.tag === 'br';
const isBlank = (n: Inline | undefined) => typeof n === 'string' && !n.trim();

/** Splits at empty lines (the editor's <br><br>) and trims what is left. */
function paragraphs(nodes: Inline[]): Inline[][] {
  const out: Inline[][] = [[]];
  nodes.forEach((node, i) => {
    const current = out[out.length - 1];
    if (isBr(node) && isBr(nodes[i + 1])) {
      if (current.length) out.push([]);
    } else if (isBr(node) && (!current.length || i === nodes.length - 1)) return;
    else current.push(node);
  });
  return out
    .map((p) => {
      const start = typeof p[0] === 'string' ? [p[0].trimStart(), ...p.slice(1)] : p;
      const last = start[start.length - 1];
      return typeof last === 'string' ? [...start.slice(0, -1), last.trimEnd()] : start;
    })
    .map((p) => p.filter((n) => n !== ''))
    .filter((p) => p.some((n) => !isBr(n) && !isBlank(n)));
}

function parseHtml(html: string): Block[] {
  const blocks: Block[] = [];
  const walk = (node: Node) => {
    let run: Node['children'] = [];
    const flush = () => {
      for (const children of paragraphs(toInline(run))) blocks.push({ tag: 'p', children });
      run = [];
    };
    for (const child of node.children) {
      if (typeof child === 'string' || !blockTags.has(child.tag)) {
        run.push(child);
        continue;
      }
      flush();
      if (headings[child.tag]) {
        for (const children of paragraphs(toInline(child.children)).slice(0, 1)) blocks.push({ tag: headings[child.tag], children });
      } else if (child.tag === 'ul' || child.tag === 'ol') {
        const items = child.children.flatMap((li) => (typeof li === 'string' ? [] : [paragraphs(toInline(li.children)).flat()]));
        if (items.some((i) => i.length)) blocks.push({ tag: child.tag, items: items.filter((i) => i.length) });
      } else if (child.tag === 'blockquote') {
        for (const children of paragraphs(toInline(child.children))) blocks.push({ tag: 'blockquote', children });
      } else walk(child);
    }
    flush();
  };
  walk(parseTree(html));
  return blocks;
}

export const blocksOf = (body: string): Block[] => (body.trimStart().startsWith('<') ? parseHtml(body) : parseMarkup(body));

export const plainText = (nodes: Inline[]): string =>
  nodes.map((n) => (typeof n === 'string' ? n : n.tag === 'br' ? ' ' : plainText(n.children))).join('');
