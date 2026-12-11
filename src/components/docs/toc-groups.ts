import type { TOCItemType } from 'fumadocs-core/toc';
import { isValidElement, type ReactNode } from 'react';

// A component page has two halves, like Apple's guidelines and reference in one page:
// guidelines up to Installation, the developer part up to Resources, then the closing links.
export type TocGroup = { label?: string; items: readonly TOCItemType[] };

const startsAt = (toc: readonly TOCItemType[], hash: string) =>
  toc.findIndex((item) => item.url === hash);

export const groupToc = (toc: readonly TOCItemType[]): readonly TocGroup[] => {
  const developers = startsAt(toc, '#installation');
  if (developers < 0) return [{ label: 'On this page', items: toc }];

  const closing = startsAt(toc, '#resources');
  const end = closing < 0 ? toc.length : closing;

  return [
    { label: 'Guidelines', items: toc.slice(0, developers) },
    { label: 'For developers', items: toc.slice(developers, end) },
    { items: toc.slice(end) },
  ].filter(({ items }) => items.length > 0);
};

// Under API reference every part repeats the component's name: AlertDialogTrigger,
// AlertDialogPopup. The contents drop that prefix, as Base UI's do, so the parts read Trigger,
// Popup, and a heading for three parts fits on a line. The first part, the root, keeps its name.
// MDX hands headings over as elements, so the plain text is read out of them first.
export const textOf = (node: ReactNode): string => {
  if (typeof node === 'string' || typeof node === 'number') return String(node);
  if (Array.isArray(node)) return node.map(textOf).join('');
  if (isValidElement<{ children?: ReactNode }>(node)) return textOf(node.props.children);
  return '';
};

const withoutPrefix = (title: ReactNode, prefix: string): ReactNode => {
  const text = textOf(title);
  const short = text.replaceAll(new RegExp(`\\b${prefix}(?=[A-Z])`, 'g'), '');
  return short === text ? title : short;
};

export const shortenApiParts = (toc: readonly TOCItemType[]): readonly TOCItemType[] => {
  const start = startsAt(toc, '#api-reference');
  const api = toc.at(start);
  const root = toc.at(start + 1);
  const prefix = textOf(root?.title);
  if (start < 0 || !api || !root || root.depth <= api.depth || !/^[A-Z]\w*$/.test(prefix)) {
    return toc;
  }

  const next = toc.findIndex((item, index) => index > start && item.depth <= api.depth);
  const end = next < 0 ? toc.length : next;

  return toc.map((item, index) =>
    index > start + 1 && index < end ? { ...item, title: withoutPrefix(item.title, prefix) } : item
  );
};
