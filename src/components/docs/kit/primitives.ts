export type Primitive = { name: string; part: string; path: string };
export type Alias = { alias: string; name: string };
export type PrimitiveRow = {
  item: string;
  primitives: readonly Primitive[];
  aliases: readonly Alias[];
};

type Export = { local: string; exported: string };

const baseImports = (code: string) =>
  new Map(
    [...code.matchAll(/import \{ (\w+)(?: as (\w+))? \} from '@base-ui\/react\/([\w-]+)'/g)].map(
      ([, part = '', local, path = '']) => [local ?? part, { part, path }]
    )
  );

const exportsOf = (code: string): Export[] =>
  [...code.matchAll(/^export \{([^}]*)\}/gm)].flatMap(([, list = '']) =>
    list
      .split(',')
      .map((entry) => entry.trim())
      .filter((entry) => entry.length > 0 && !entry.startsWith('type '))
      .map((entry) => {
        const [local = '', exported = local] = entry.split(/\s+as\s+/);
        return { local, exported };
      })
  );

const isPrimitive = ({ exported }: Export) => exported.endsWith('Primitive');

export const primitivesOf = (code: string): Primitive[] => {
  const imports = baseImports(code);
  return exportsOf(code)
    .filter(isPrimitive)
    .flatMap(({ local, exported }) => {
      const source = imports.get(local);
      return source ? [{ name: exported, ...source }] : [];
    });
};

export const aliasesOf = (code: string): Alias[] =>
  exportsOf(code)
    .filter((entry) => entry.local !== entry.exported && !isPrimitive(entry))
    .map(({ local, exported }) => ({ alias: exported, name: local }));

export const primitiveRows = (files: readonly { file: string; code: string }[]): PrimitiveRow[] =>
  files
    .map(({ file, code }) => ({
      item: file.replace(/\.tsx$/, ''),
      primitives: primitivesOf(code),
      aliases: aliasesOf(code),
    }))
    .filter(({ primitives, aliases }) => primitives.length > 0 || aliases.length > 0)
    .toSorted((a, b) => a.item.localeCompare(b.item));

export const baseUiDocs = (path: string) => `https://base-ui.com/react/components/${path}`;
