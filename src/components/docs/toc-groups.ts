import type { TOCItemType } from 'fumadocs-core/toc';
import { Children, isValidElement, type ReactNode } from 'react';

export type TocGroup = { label?: string; items: readonly TOCItemType[] };

const wholePage = 'On this page';

const startsAt = (toc: readonly TOCItemType[], hash: string) =>
  toc.findIndex((item) => item.url === hash);

export const groupToc = (toc: readonly TOCItemType[]): readonly TocGroup[] => {
  const developers = startsAt(toc, '#installation');
  if (developers < 0) return [{ label: wholePage, items: toc }];

  const closing = startsAt(toc, '#resources');
  const end = closing < 0 ? toc.length : closing;

  return [
    { label: 'Guidelines', items: toc.slice(0, developers) },
    { label: 'For developers', items: toc.slice(developers, end) },
    { items: toc.slice(end) },
  ].filter(({ items }) => items.length > 0);
};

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

type Part = { id?: string; title?: string; children?: ReactNode };

const partsIn = (children: ReactNode) =>
  Children.toArray(children)
    .filter(isValidElement<Part>)
    .map(({ props }) => props);

export const headingOf = (scene: ReactNode): Part => partsIn(scene).at(0) ?? {};

const scenesIn = (children: ReactNode): TOCItemType[] =>
  partsIn(children)
    .map(({ children: scene }) => headingOf(scene))
    .map(({ children: title, id }) => ({ depth: 2, title, url: `#${id}` }));

export const sceneGroups = (children: ReactNode): readonly TocGroup[] => {
  const tasks = partsIn(children).filter(({ title }) => title !== undefined);
  return tasks.length === 0
    ? [{ label: wholePage, items: scenesIn(children) }]
    : tasks.map((task) => ({ label: task.title, items: scenesIn(task.children) }));
};
