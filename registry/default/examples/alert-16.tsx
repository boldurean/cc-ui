'use client';

import { CheckIcon, TriangleAlertIcon } from 'lucide-react';
import { type KeyboardEvent, type ReactNode, useState } from 'react';
import { Alert, AlertAction, AlertDescription, AlertTitle } from '@/registry/default/ui/alert';
import { Button } from '@/registry/default/ui/button';
import { Input } from '@/registry/default/ui/input';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/registry/default/ui/table';

const total = 48;

type Row = { row: number; part: string; number?: string; stock: number };

const firstRows: Row[] = [
  { row: 11, part: 'Fiber cable, 3 m', number: 'FC-210', stock: 96 },
  { row: 12, part: 'Rail kit, 2U', stock: 12 },
  { row: 13, part: 'Cage nuts, 100', number: 'CN-018', stock: 2410 },
];

const lastRows: Row[] = [
  { row: 30, part: 'SSD, 960 GB', number: 'SD-018', stock: 18 },
  { row: 31, part: 'Power cable set', stock: 40 },
];

const incomplete = [...firstRows, ...lastRows].filter(({ number }) => number === undefined);

const allIn = {
  title: `All ${total} rows imported`,
  text: 'Rows 12 and 31 have their part number now.',
  action: 'See the parts',
};

const wordsFor = (missing: Row[]) => {
  const count = missing.length;
  if (count === 0) return allIn;
  const names = missing.map(({ row }) => row).join(' and ');
  const start = count === 1 ? `Row ${names} has` : `Rows ${names} have`;

  return {
    title: `${total - count} of ${total} rows imported`,
    text: `${start} no part number. Type it in below.`,
    action: count === 1 ? 'Download the row' : `Download the ${count} rows`,
  };
};

const ImportResult = ({ missing }: { missing: Row[] }) => {
  const { title, text, action } = wordsFor(missing);
  const done = missing.length === 0;

  return (
    <Alert aria-live="polite" variant={done ? 'success' : 'warning'}>
      {done ? <CheckIcon aria-hidden="true" /> : <TriangleAlertIcon aria-hidden="true" />}
      <AlertTitle className="tabular-nums">{title}</AlertTitle>
      <AlertDescription className="@max-xs:min-h-15">{text}</AlertDescription>
      <AlertAction>
        <Button size="xs" variant="outline">
          {action}
        </Button>
      </AlertAction>
    </Alert>
  );
};

type NumberInputProps = { row: number; imported: boolean; onSave: (number: string) => void };

const NumberInput = ({ row, imported, onSave }: NumberInputProps) => {
  const [number, setNumber] = useState('');
  const save = () => onSave(number.trim());

  const saveOnEnter = ({ key }: KeyboardEvent) => {
    if (key === 'Enter') save();
  };

  return (
    <div className="relative -ms-2.5 w-36 @max-sm:w-28">
      <Input
        aria-label={`Part number of row ${row}`}
        autoCapitalize="characters"
        autoComplete="off"
        autoCorrect="off"
        enterKeyHint="done"
        onBlur={save}
        onKeyDown={saveOnEnter}
        onValueChange={(next) => setNumber(next.toUpperCase())}
        placeholder="e.g. AB-123"
        size="sm"
        spellCheck={false}
        value={number}
      />
      {imported ? (
        <CheckIcon
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 end-2.5 my-auto size-4 text-success-foreground"
        />
      ) : null}
    </div>
  );
};

type PartRowProps = { row: Row; children: ReactNode };

const PartRow = ({ row: { row, part, stock }, children }: PartRowProps) => (
  <TableRow className="h-11">
    <TableCell className="py-0 ps-4 text-muted-foreground @max-sm:pe-1.5">{row}</TableCell>
    <TableCell className="whitespace-normal py-0 font-medium leading-4.5 @max-sm:ps-1.5">
      {part}
    </TableCell>
    <TableCell className="py-0 text-muted-foreground @max-sm:pe-4">{children}</TableCell>
    <TableCell className="py-0 pe-4 text-end @max-sm:hidden">
      {stock.toLocaleString('en')}
    </TableCell>
  </TableRow>
);

const RowsBetween = () => (
  <TableRow className="h-9 text-muted-foreground text-xs">
    <TableCell aria-hidden="true" className="py-0 ps-4">
      ···
    </TableCell>
    <TableCell className="py-0 @max-sm:ps-1.5" colSpan={3}>
      16 more rows, all in
    </TableCell>
  </TableRow>
);

const Columns = () => (
  <TableHeader>
    <TableRow>
      <TableHead className="h-9 w-14 ps-4 text-xs @max-sm:w-auto @max-sm:pe-1.5">Row</TableHead>
      <TableHead className="h-9 text-xs @max-sm:ps-1.5">Part</TableHead>
      <TableHead className="h-9 w-46 text-xs @max-sm:w-auto @max-sm:pe-4">Part number</TableHead>
      <TableHead className="h-9 w-24 pe-4 text-end text-xs @max-sm:hidden">In stock</TableHead>
    </TableRow>
  </TableHeader>
);

export function Alert16() {
  const [typed, setTyped] = useState<Record<number, string>>({});
  const isMissing = ({ row }: Row) => (typed[row] ?? '') === '';

  const toRow = (part: Row) => (
    <PartRow key={part.row} row={part}>
      {part.number ?? (
        <NumberInput
          imported={!isMissing(part)}
          onSave={(number) => setTyped((before) => ({ ...before, [part.row]: number }))}
          row={part.row}
        />
      )}
    </PartRow>
  );

  return (
    <div className="@container w-full max-w-2xl overflow-hidden rounded-2xl border bg-background">
      <div className="flex h-14 items-center justify-between gap-4 px-4">
        <p className="font-semibold">Import parts</p>
        <p className="text-muted-foreground text-sm">parts-leeds.csv</p>
      </div>
      <div className="px-4 pb-3">
        <ImportResult missing={incomplete.filter(isMissing)} />
      </div>
      <Table aria-label="Rows of parts-leeds.csv">
        <Columns />
        <TableBody>
          {firstRows.map(toRow)}
          <RowsBetween />
          {lastRows.map(toRow)}
        </TableBody>
      </Table>
    </div>
  );
}
