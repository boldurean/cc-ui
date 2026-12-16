'use client';

import { ArrowRightIcon, CheckIcon, FileTextIcon } from 'lucide-react';
import { type RefObject, useRef, useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import {
  Frame,
  FrameFooter,
  FrameHeader,
  FramePanel,
  FrameTitle,
} from '@/registry/default/ui/frame';
import {
  Select,
  SelectItem,
  SelectPopup,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from '@/registry/default/ui/select';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/registry/default/ui/table';

const columns = [
  { name: 'Part no', sample: 'PC-204' },
  { name: 'EUR', sample: '4.00' },
  { name: 'Qty', sample: '340' },
  { name: 'Vendor', sample: 'Hartmann' },
  { name: 'Shelf', sample: 'B4' },
];

const fields = [
  'Part number',
  'In stock',
  'Supplier',
  'Shelf',
  'Price',
  'Lowest stock',
  'Warranty',
];

// Any number of columns can stay out, so this one never leaves the list.
const leftOut = 'Leave it out';

type Fields = Record<string, string | null>;
type Column = (typeof columns)[number];

type FieldSelectProps = {
  column: string;
  field: string | null;
  free: string[];
  missing: boolean;
  onPick: (field: string) => void;
  triggerRef?: RefObject<HTMLButtonElement | null>;
};

const FieldSelect = ({ column, field, free, missing, onPick, triggerRef }: FieldSelectProps) => (
  <Select onValueChange={(next) => onPick(next ?? leftOut)} value={field}>
    <SelectTrigger
      aria-invalid={missing || undefined}
      aria-label={`Field for ${column}`}
      className="min-w-0"
      ref={triggerRef}
      size="sm"
    >
      <SelectValue placeholder="Pick a field" />
    </SelectTrigger>
    <SelectPopup alignItemWithTrigger={false}>
      {free.map((name) => (
        <SelectItem key={name} value={name}>
          {name}
        </SelectItem>
      ))}
      <SelectSeparator />
      <SelectItem value={leftOut}>{leftOut}</SelectItem>
    </SelectPopup>
  </Select>
);

const ColumnState = ({ ready, missing }: { ready: boolean; missing: boolean }) =>
  ready ? (
    <>
      <CheckIcon aria-hidden="true" className="ms-auto size-4 text-muted-foreground" />
      <span className="sr-only">Ready</span>
    </>
  ) : (
    <span
      className={`text-xs ${missing ? 'text-destructive-foreground' : 'text-muted-foreground'}`}
    >
      Needs a field
    </span>
  );

type RowProps = Omit<FieldSelectProps, 'column'> & { column: Column };

const ColumnRow = ({ column, ...select }: RowProps) => (
  <TableRow>
    <TableCell>
      <p className="truncate font-medium leading-5">{column.name}</p>
      <p className="truncate text-muted-foreground text-xs leading-4 @lg:hidden">{column.sample}</p>
    </TableCell>
    <TableCell className="text-muted-foreground @max-lg:hidden">
      <span className="flex items-center justify-between gap-4">
        {column.sample}
        <ArrowRightIcon aria-hidden="true" className="size-4 opacity-64 rtl:rotate-180" />
      </span>
    </TableCell>
    <TableCell className="@max-sm:ps-1 @max-sm:pe-4">
      <FieldSelect {...select} column={column.name} />
    </TableCell>
    <TableCell className="text-right @max-sm:hidden">
      <ColumnState missing={select.missing} ready={select.field !== null} />
    </TableCell>
  </TableRow>
);

export function Select38() {
  const firstOpen = useRef<HTMLButtonElement>(null);
  const [asked, setAsked] = useState(false);
  const [picked, setPicked] = useState<Fields>({
    'Part no': 'Part number',
    EUR: null,
    Qty: 'In stock',
    Vendor: 'Supplier',
    Shelf: 'Shelf',
  });
  const fieldOf = (name: string) => picked[name] ?? null;
  const open = columns.filter(({ name }) => fieldOf(name) === null);
  const ready = columns.length - open.length;

  // A field that another column has taken is not in the list.
  const freeFor = (name: string) =>
    fields.filter((field) => field === fieldOf(name) || !Object.values(picked).includes(field));

  const importParts = () => {
    setAsked(true);
    firstOpen.current?.focus();
  };

  return (
    <Frame className="@container w-full max-w-2xl">
      <FrameHeader className="h-12 flex-row items-center justify-between gap-4 px-4 py-0">
        <FrameTitle>Match the columns</FrameTitle>
        <p className="flex min-w-0 items-center gap-1.5 text-muted-foreground text-sm @max-xs:hidden">
          <FileTextIcon aria-hidden="true" className="size-3.5 shrink-0" />
          <span className="truncate">parts-leeds.csv</span>
        </p>
      </FrameHeader>
      <FramePanel className="overflow-hidden p-0">
        <Table aria-label="Columns of parts-leeds.csv" className="table-fixed">
          <TableHeader>
            <TableRow>
              <TableHead className="w-30 @max-sm:w-24 @max-xs:w-21">In the file</TableHead>
              <TableHead className="w-40 @max-lg:hidden">First line</TableHead>
              <TableHead className="@lg:w-60 @max-sm:ps-1">In our list</TableHead>
              <TableHead className="@max-lg:w-28 @max-sm:hidden">
                <span className="sr-only">State</span>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {columns.map((column) => (
              <ColumnRow
                column={column}
                field={fieldOf(column.name)}
                free={freeFor(column.name)}
                key={column.name}
                missing={asked && fieldOf(column.name) === null}
                onPick={(field) => setPicked({ ...picked, [column.name]: field })}
                triggerRef={column === open.at(0) ? firstOpen : undefined}
              />
            ))}
          </TableBody>
        </Table>
      </FramePanel>
      <FrameFooter className="flex items-center justify-between gap-4 ps-4 pe-1 pt-2 pb-1">
        <p aria-live="polite" className="text-muted-foreground text-sm tabular-nums">
          {ready} of {columns.length}
          <span className="@max-xs:hidden"> columns are</span> ready
        </p>
        <Button onClick={importParts}>Import 48 parts</Button>
      </FrameFooter>
    </Frame>
  );
}
