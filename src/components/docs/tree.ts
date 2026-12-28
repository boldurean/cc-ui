import type * as PageTree from 'fumadocs-core/page-tree';
import type { ReactNode } from 'react';
import { nodeText } from '@/components/docs/kit/node-text';

const containsPage = (node: PageTree.Node, url: string): boolean => {
  if (node.type === 'page') return node.url === url;
  if (node.type === 'separator') return false;
  return node.index?.url === url || node.children.some((child) => containsPage(child, url));
};

export const sectionOf = (
  nodes: PageTree.Node[],
  url: string,
  inherited?: ReactNode
): ReactNode => {
  const index = nodes.findIndex((node) => containsPage(node, url));
  const node = nodes.at(index);
  if (index < 0 || !node) return undefined;

  const separator = nodes.slice(0, index).findLast((sibling) => sibling.type === 'separator');
  const section = separator?.name ?? inherited;
  if (node.type !== 'folder') return section;
  return sectionOf(node.children, url, node.name) ?? section;
};

export type NavGroup = { key: string; label?: ReactNode; pages: PageTree.Item[] };

const pagesOf = (nodes: PageTree.Node[]): PageTree.Item[] =>
  nodes.flatMap((node) => {
    if (node.type === 'page') return [node];
    if (node.type === 'folder')
      return [...(node.index ? [node.index] : []), ...pagesOf(node.children)];
    return [];
  });

const withPage = (groups: NavGroup[], page: PageTree.Item): NavGroup[] => {
  const last = groups.at(-1);
  if (!last) return [{ key: 'start', pages: [page] }];
  return [...groups.slice(0, -1), { ...last, pages: [...last.pages, page] }];
};

const keyOf = (node: PageTree.Separator | PageTree.Folder, index: number) =>
  node.$id ?? `${node.type}-${index}`;

export const nameUnder = (section: ReactNode, name: ReactNode) =>
  nodeText(name) === nodeText(section) ? 'Overview' : name;

const withOwnNames = ({ label, pages, ...group }: NavGroup): NavGroup => ({
  ...group,
  label,
  pages: pages.map((page) => ({ ...page, name: nameUnder(label, page.name) })),
});

export const groupsOf = (nodes: PageTree.Node[]): NavGroup[] =>
  nodes
    .reduce<NavGroup[]>((groups, node, index) => {
      if (node.type === 'page') return withPage(groups, node);
      if (node.type === 'separator')
        return [...groups, { key: keyOf(node, index), label: node.name, pages: [] }];
      return [...groups, { key: keyOf(node, index), label: node.name, pages: pagesOf([node]) }];
    }, [])
    .filter((group) => group.pages.length > 0)
    .map(withOwnNames);
