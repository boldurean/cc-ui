import { Fragment } from 'react';
import { baseUiDocs, primitiveRows } from '@/components/docs/kit/primitives';
import { linkClassName } from '@/components/docs/kit/sections';
import { AttributesTable, type AttributeRow } from '@/components/docs/kit/tables';
import { cn } from 'cn';

const uiSources = import.meta.glob<string>('/registry/default/ui/*.tsx', {
  eager: true,
  query: '?raw',
  import: 'default',
});

const rows = primitiveRows(
  Object.entries(uiSources).map(([path, code]) => ({ file: path.split('/').at(-1) ?? path, code }))
);

const nameClassName = 'font-mono text-[13px] text-foreground';

export const partRows: AttributeRow[] = rows
  .filter(({ primitives }) => primitives.length > 0)
  .map(({ item, primitives }) => ({
    name: item,
    description: primitives.map((primitive, at) => (
      <Fragment key={primitive.name}>
        {at > 0 ? ', ' : null}
        <a
          href={baseUiDocs(primitive.path)}
          target="_blank"
          rel="noreferrer"
          className={cn(linkClassName, 'font-mono text-[13px]')}
        >
          {primitive.name}
        </a>
      </Fragment>
    )),
  }));

export const aliasRows: AttributeRow[] = rows
  .flatMap(({ item, aliases }) => aliases.map((alias) => ({ ...alias, item })))
  .toSorted((a, b) => a.alias.localeCompare(b.alias))
  .map(({ alias, name, item }) => ({
    name: alias,
    description: (
      <>
        <code className={nameClassName}>{name}</code> from {item}
      </>
    ),
  }));

export const partColumns = ['Component', 'Base UI part'] as const;
export const aliasColumns = ['shadcn name', 'Same as'] as const;

export const PrimitivesTable = () => <AttributesTable rows={partRows} columns={partColumns} />;

export const AliasesTable = () => <AttributesTable rows={aliasRows} columns={aliasColumns} />;
