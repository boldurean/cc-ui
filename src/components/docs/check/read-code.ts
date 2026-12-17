import { parse, type ParserOptions } from '@babel/parser';
import plugin from '@/registry/default/lint/cc-ui.mjs';

// Reads the code of a screen and asks our lint rules about it. The code is only text here: it is
// taken apart, and no part of it ever runs.

export type Finding = { rule: string; line: number; data: Record<string, string | number> };
export type Reading =
  | { kind: 'read'; findings: readonly Finding[]; known: number }
  | { kind: 'unreadable'; line: number }
  | { kind: 'tooLong' };

/** One screen is a few thousand characters. More than this is a whole app. */
export const longest = 100_000;

type Node = { type: string; parent?: Node; [key: string]: unknown };

const options: ParserOptions = {
  sourceType: 'module',
  allowReturnOutsideFunction: true,
  plugins: ['jsx', 'typescript', 'estree', 'decorators'],
};

type Attempt = { tree: Node } | { line: number };

const attempt = (code: string): Attempt => {
  try {
    return { tree: parse(code, options).program as unknown as Node };
  } catch (error) {
    const { loc } = error as { loc?: { line: number } };
    return { line: loc?.line ?? 1 };
  }
};

// People paste a whole file, or a few elements next to each other, which need one around them.
const treeOf = (code: string): Attempt => {
  const file = attempt(code);
  if ('tree' in file) return file;
  const elements = attempt(`<>${code}</>`);
  return 'tree' in elements ? elements : { line: Math.max(file.line, elements.line) };
};

const isNode = (value: unknown): value is Node =>
  typeof value === 'object' && value !== null && 'type' in value && typeof value.type === 'string';

// The rules look at what stands around an element, so every node learns its parent on the way.
const nodesIn = (node: Node, parent?: Node): readonly Node[] => {
  const children = Object.values(node).flat().filter(isNode);
  Object.assign(node, { parent });
  return [node, ...children.flatMap((child) => nodesIn(child, node))];
};

type Named = { name?: string };
const tagOf = (element: Node) => {
  const { name } = element.openingElement as { name: Node & Named };
  return name.type === 'JSXIdentifier' ? (name.name ?? '') : '';
};

const pascal = (slug: string) =>
  slug
    .split('-')
    .map((word) => `${word.charAt(0).toUpperCase()}${word.slice(1)}`)
    .join('');

const importsIn = (nodes: readonly Node[]) =>
  nodes
    .filter(({ type }) => type === 'ImportDeclaration')
    .flatMap((node) => node.specifiers as { local: { name: string } }[])
    .map(({ local }) => local.name);

// A part of a file comes without its imports. Names such as DialogContent then count as ours.
const missingImport = (names: readonly string[]): Node => ({
  type: 'ImportDeclaration',
  source: { value: '@/components/ui/pasted' },
  specifiers: names.map((name) => ({
    type: 'ImportSpecifier',
    imported: { name },
    local: { name },
  })),
});

const fromUi = /(?:^|\/)ui\//;
const fromUiIn = (nodes: readonly Node[]) =>
  importsIn(
    nodes.filter(
      ({ type, source }) =>
        type === 'ImportDeclaration' && fromUi.test((source as { value: string }).value)
    )
  );

/** What our rules find in a piece of code. `components` are the slugs of the parts we know. */
export const readCode = (code: string, components: readonly string[]): Reading => {
  if (code.length > longest) return { kind: 'tooLong' };
  const result = treeOf(code);
  if ('line' in result) return { kind: 'unreadable', line: result.line };

  const nodes = nodesIn(result.tree);
  const elements = nodes.filter(({ type }) => type === 'JSXElement');
  const tags = elements.map(tagOf);
  const imported = new Set(importsIn(nodes));
  const starts = components.map(pascal);
  const pasted = [...new Set(tags)].filter(
    (tag) => !imported.has(tag) && starts.some((start) => tag.startsWith(start))
  );
  const known = new Set([...pasted, ...fromUiIn(nodes)]);
  const imports = [
    ...nodes.filter(({ type }) => type === 'ImportDeclaration'),
    missingImport(pasted),
  ];

  const findings = Object.entries(plugin.rules).flatMap(([rule, { create }]) => {
    const found = new Set<Finding>();
    const visitors = create({
      report: ({ node, data }) => found.add({ rule, line: node.loc?.start.line ?? 1, data }),
    });
    imports.forEach((node) => visitors.ImportDeclaration(node));
    elements.forEach((node) => visitors.JSXElement(node));
    return [...found];
  });

  return {
    kind: 'read',
    findings: findings.toSorted((a, b) => a.line - b.line),
    known: tags.filter((tag) => known.has(tag)).length,
  };
};
