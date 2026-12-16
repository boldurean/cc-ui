const tableRowOf = (markdown: string) =>
  markdown
    .split('\n')
    .filter((line) => line.trim().startsWith('|'))
    .at(-1) ?? markdown;

export const plainText = (markdown: string) =>
  tableRowOf(markdown)
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/^\s*>\s/, '')
    .replace(/[|*_`#]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

// The footer count. Empty before a search and when nothing matches, since the list says so itself.
export const resultLabel = (count = 0) => {
  if (count === 0) return '';
  return count === 1 ? '1 result' : `${count} results`;
};

// One search hit, whatever Fumadocs grouped it in. Tables come back as rows, and each row is a hit.
export type Hit = {
  id: string;
  url: string;
  type: 'page' | 'heading' | 'text';
  text: string;
  trail?: string;
};

type SearchRecord = {
  id: string;
  url: string;
  type: Hit['type'];
  content: unknown;
  breadcrumbs?: unknown[];
};
type Item = SearchRecord | { type: 'table'; rows: SearchRecord[] };

const toHit = ({ id, url, type, content, breadcrumbs }: SearchRecord): Hit => ({
  id,
  url,
  type,
  text: typeof content === 'string' ? plainText(content) : '',
  trail: type === 'page' ? String(breadcrumbs?.at(-1) ?? '') || undefined : undefined,
});

export const hitsOf = (items: readonly Item[]): Hit[] =>
  items.flatMap((item) => (item.type === 'table' ? item.rows : [item])).map(toHit);
