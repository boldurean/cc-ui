'use client';

import { cn } from 'cn';
import { AlignCenterIcon, AlignLeftIcon, AlignRightIcon } from 'lucide-react';
import { useState } from 'react';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/registry/default/ui/table';
import { ToggleGroup, ToggleGroupItem } from '@/registry/default/ui/toggle-group';
import {
  Tooltip,
  TooltipPopup,
  TooltipProvider,
  TooltipTrigger,
} from '@/registry/default/ui/tooltip';

const columns = {
  part: { name: 'Part', look: 'font-medium' },
  number: { name: 'Number', look: 'text-muted-foreground @max-sm:hidden' },
  stock: { name: 'In stock', look: '@max-sm:hidden' },
  price: { name: 'Price', look: '@md:w-42' },
};

type Column = keyof typeof columns;

const order = ['part', 'number', 'stock', 'price'] as const;

const parts: Record<Column, string>[] = [
  { part: 'Laptop, 14 inch', number: 'LT-140', stock: '24', price: '€1,140.00' },
  { part: 'Docking station', number: 'DK-040', stock: '31', price: '€95.00' },
  { part: 'Power cable set', number: 'PW-112', stock: '40', price: '€12.50' },
  { part: 'Fiber cable, 3 m', number: 'FC-210', stock: '96', price: '€6.00' },
  { part: 'Patch cable, 3 m', number: 'PC-204', stock: '340', price: '€4.00' },
];

const alignments = {
  left: { name: 'Align left', Icon: AlignLeftIcon, look: 'text-left' },
  center: { name: 'Align center', Icon: AlignCenterIcon, look: 'text-center' },
  right: { name: 'Align right', Icon: AlignRightIcon, look: 'text-right' },
};

type Alignment = keyof typeof alignments;

const firstAligned: Record<Column, Alignment> = {
  part: 'left',
  number: 'left',
  stock: 'right',
  price: 'right',
};

// The line around the picked column is drawn over the cells, so no column changes its width.
const pickedCell =
  'bg-primary/4 before:pointer-events-none before:absolute before:inset-x-0 before:-inset-y-px before:border-primary before:border-x-[1.5px]';
const pickedHead =
  'text-primary before:top-0 before:border-t-[1.5px] first:before:rounded-ss-[calc(var(--radius-xl)-1px)] last:before:rounded-se-[calc(var(--radius-xl)-1px)]';
const pickedEnd =
  'in-[tr:last-child]:before:bottom-0 in-[tr:last-child]:before:border-b-[1.5px] in-[tr:last-child]:first:before:rounded-es-[calc(var(--radius-xl)-1px)] in-[tr:last-child]:last:before:rounded-ee-[calc(var(--radius-xl)-1px)]';

type AlignToolsProps = {
  column: Column;
  aligned: Alignment;
  onAlign: (alignment: Alignment) => void;
};

const AlignTools = ({ column, aligned, onAlign }: AlignToolsProps) => (
  <TooltipProvider>
    <ToggleGroup
      aria-label={`Align ${columns[column].name}`}
      className="rounded-xl border bg-background p-1 shadow-xs/5"
      // A column is always aligned one way, so a second press on the same side changes nothing.
      onValueChange={([next], details) => (next ? onAlign(next as Alignment) : details.cancel())}
      size="sm"
      value={[aligned]}
    >
      {Object.entries(alignments).map(([id, { name, Icon }]) => (
        <Tooltip key={id}>
          <TooltipTrigger render={<ToggleGroupItem aria-label={name} value={id} />}>
            <Icon aria-hidden="true" />
          </TooltipTrigger>
          <TooltipPopup>{name}</TooltipPopup>
        </Tooltip>
      ))}
    </ToggleGroup>
  </TooltipProvider>
);

type CellProps = { column: Column; aligned: Alignment; picked: boolean };

const ColumnHead = ({ column, aligned, picked, onPick }: CellProps & { onPick: () => void }) => (
  <TableHead
    className={cn(
      'relative',
      columns[column].look,
      alignments[aligned].look,
      picked && [pickedCell, pickedHead]
    )}
  >
    <button
      aria-pressed={picked}
      className="cursor-pointer outline-none after:absolute after:inset-0 not-aria-pressed:hover:text-foreground focus-visible:after:ring-2 focus-visible:after:ring-ring focus-visible:after:ring-inset"
      onClick={onPick}
      type="button"
    >
      {columns[column].name}
    </button>
  </TableHead>
);

const ColumnCell = ({ column, aligned, picked, children }: CellProps & { children: string }) => (
  <TableCell
    className={cn(
      'relative h-11',
      columns[column].look,
      alignments[aligned].look,
      picked && [pickedCell, pickedEnd]
    )}
  >
    {children}
  </TableCell>
);

export function ToggleGroup14() {
  const [picked, setPicked] = useState<Column>('price');
  const [aligned, setAligned] = useState(firstAligned);

  return (
    <Frame className="@container w-full max-w-2xl">
      <FrameHeader className="h-12 flex-row items-center gap-2 py-0 ps-4 pe-1.5">
        <FrameTitle>Price list</FrameTitle>
        <p className="flex-1 text-muted-foreground text-sm">
          <span className="@max-xs:hidden">December 2026</span>
        </p>
        <AlignTools
          aligned={aligned[picked]}
          column={picked}
          onAlign={(alignment) => setAligned({ ...aligned, [picked]: alignment })}
        />
      </FrameHeader>
      <FramePanel className="overflow-hidden p-0">
        <Table aria-label="Price list">
          <TableHeader>
            <TableRow>
              {order.map((column) => (
                <ColumnHead
                  aligned={aligned[column]}
                  column={column}
                  key={column}
                  onPick={() => setPicked(column)}
                  picked={picked === column}
                />
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {parts.map((part) => (
              <TableRow key={part.number}>
                {order.map((column) => (
                  <ColumnCell
                    aligned={aligned[column]}
                    column={column}
                    key={column}
                    picked={picked === column}
                  >
                    {part[column]}
                  </ColumnCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </FramePanel>
    </Frame>
  );
}
