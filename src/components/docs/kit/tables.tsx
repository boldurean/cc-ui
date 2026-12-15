import { Fragment, type ReactNode } from 'react';
import { PullLink } from '@/components/docs/changes';
import { Frame } from '@/registry/default/ui/frame';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/registry/default/ui/table';
import { cn } from 'cn';

export type PropRow = { name: string; type: string; default?: string; description: ReactNode };
export type AttributeRow = { name: string; description: ReactNode };
/** A row of a change log also names the pull request it came with. `notify` counts it in the sidebar:
 *  for a change people have to act on, or a new thing they can use. Not for small fixes. */
export type FactRow = AttributeRow & { pr?: number; notify?: true };

// Docs tables are our Table in its card variant inside a Frame. Cells wrap,
// and on a narrow screen the table keeps its columns and scrolls sideways.
const table = 'table-fixed';
const wrap = 'align-top leading-5 whitespace-normal';
const name = 'font-mono text-[13px] font-medium text-foreground';
const description = 'text-sm text-muted-foreground';

// Long camelCase names, such as focusableWhenDisabled, may break before a capital letter only.
type CamelPart = { part: string; at: number };

const camelParts = (text: string) =>
  text
    .split(/(?=[A-Z])/)
    .reduce<readonly CamelPart[]>(
      (parts, part) => [
        ...parts,
        { part, at: (parts.at(-1)?.at ?? 0) + (parts.at(-1)?.part.length ?? 0) },
      ],
      []
    );

const PropName = ({ children }: { children: string }) =>
  camelParts(children).map(({ part, at }) => (
    <Fragment key={at}>
      {at > 0 ? <wbr /> : null}
      {part}
    </Fragment>
  ));

const TypeChip = ({ children }: { children: string }) => (
  <code className="rounded-sm bg-code-chip px-1.5 py-px font-mono text-xs leading-[18px] text-code-chip-foreground [box-decoration-break:clone]">
    {children}
  </code>
);

const Head = ({ labels }: { labels: readonly string[] }) => (
  <TableHeader>
    <TableRow>
      {labels.map((label) => (
        <TableHead key={label} scope="col">
          {label}
        </TableHead>
      ))}
    </TableRow>
  </TableHeader>
);

export const PropsTable = ({ rows }: { rows: readonly PropRow[] }) => (
  <Frame className="not-prose my-4">
    <Table variant="card" className={cn(table, 'min-w-[600px]')}>
      <colgroup>
        <col className="w-40" />
        <col className="w-[30%]" />
        <col className="w-24" />
        <col />
      </colgroup>
      <Head labels={['Prop', 'Type', 'Default', 'Description']} />
      <TableBody>
        {rows.map((row) => (
          <TableRow key={row.name}>
            <TableCell className={cn(wrap, name)}>
              <PropName>{row.name}</PropName>
            </TableCell>
            <TableCell className={wrap}>
              <TypeChip>{row.type}</TypeChip>
            </TableCell>
            <TableCell className={cn(wrap, 'font-mono text-xs text-muted-foreground')}>
              {row.default ?? '–'}
            </TableCell>
            <TableCell className={cn(wrap, description)}>{row.description}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  </Frame>
);

type TwoColumnsProps = {
  rows: readonly FactRow[];
  columns: readonly [string, string];
  nameClassName: string;
};

const TwoColumns = ({ rows, columns, nameClassName }: TwoColumnsProps) => (
  <Frame className="not-prose my-4">
    <Table variant="card" className={table}>
      <colgroup>
        <col className="w-[34%]" />
        <col />
      </colgroup>
      <Head labels={columns} />
      <TableBody>
        {rows.map((row) => (
          // A change log can hold two changes of one day, each with its own pull request.
          <TableRow key={`${row.name} ${row.pr ?? ''}`}>
            <TableCell className={cn(wrap, nameClassName)}>{row.name}</TableCell>
            <TableCell className={cn(wrap, description)}>
              {row.description}
              {row.pr ? (
                <>
                  {' '}
                  <PullLink pr={row.pr} />
                </>
              ) : null}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  </Frame>
);

type AttributesTableProps = { rows: readonly AttributeRow[]; columns?: readonly [string, string] };

export const AttributesTable = ({
  rows,
  columns = ['Attribute', 'When it is there'],
}: AttributesTableProps) => <TwoColumns rows={rows} columns={columns} nameClassName={name} />;

// Plain facts in two columns: specifications, a change log. The first column is words, not code.
type FactsTableProps = { rows: readonly FactRow[]; columns: readonly [string, string] };

export const FactsTable = ({ rows, columns }: FactsTableProps) => (
  <TwoColumns
    rows={rows}
    columns={columns}
    nameClassName="text-sm font-medium text-foreground tabular-nums"
  />
);
