import { Fragment, type ReactNode } from 'react';
import { blocksOf, plainText, type Inline } from '../content/richText';

function inline(nodes: Inline[]): ReactNode[] {
  return nodes.map((node, i) => {
    if (typeof node === 'string') return <Fragment key={i}>{node}</Fragment>;
    if (node.tag === 'br') return <br key={i} />;
    if (node.tag === 'a') {
      const external = /^https?:/i.test(node.href ?? '');
      return (
        <a key={i} href={node.href} {...(external && { target: '_blank', rel: 'noopener noreferrer' })}>
          {inline(node.children)}
        </a>
      );
    }
    const Tag = node.tag;
    return <Tag key={i}>{inline(node.children)}</Tag>;
  });
}

const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/[‘’ʻʼ'`]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

/** Headings of an article body, for the table of contents. */
export const headingsOf = (body: string) =>
  blocksOf(body).flatMap((b) => {
    if (b.tag !== 'h2') return [];
    const text = plainText(b.children);
    return [{ id: slugify(text), text }];
  });

/** Renders an article body (see src/content/richText.ts for the two source formats). */
export function ArticleBody({ body }: { body: string }) {
  return (
    <div className="prose">
      {blocksOf(body).map((block, i) => {
        if ('items' in block) {
          const List = block.tag;
          return (
            <List key={i}>
              {block.items.map((item, j) => (
                <li key={j}>{inline(item)}</li>
              ))}
            </List>
          );
        }
        if (block.tag === 'h2') {
          return (
            <h2 key={i} id={slugify(plainText(block.children))}>
              {inline(block.children)}
            </h2>
          );
        }
        const Tag = block.tag;
        return (
          <Tag key={i} className={i === 0 && block.tag === 'p' ? 'lead' : undefined}>
            {inline(block.children)}
          </Tag>
        );
      })}
    </div>
  );
}
