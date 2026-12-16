'use client';

import {
  ChevronLeftIcon,
  ChevronRightIcon,
  DownloadIcon,
  type LucideIcon,
  MinusIcon,
  PlusIcon,
  PrinterIcon,
} from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { ScrollArea } from '@/registry/default/ui/scroll-area';
import {
  Toolbar,
  ToolbarButton,
  ToolbarGroup,
  ToolbarSeparator,
} from '@/registry/default/ui/toolbar';
import {
  Tooltip,
  TooltipPopup,
  TooltipProvider,
  TooltipTrigger,
} from '@/registry/default/ui/tooltip';

type Row = { name: string; count: string; result: string };
type Page = { title: string; count: string; result: string; rows: Row[]; total?: Row };

const packed = (box: number): Row => ({ name: `Box ${box}`, count: '30', result: '4 kg' });
const tested = (box: number): Row => ({ name: `Box ${box}`, count: '30', result: '30' });

const packingList = { title: 'Packing list', count: 'Cables', result: 'Weight' };
const cableTest = { title: 'Cable test', count: 'Tested', result: 'Good' };

const pages: Page[] = [
  { ...packingList, rows: [1, 2, 3, 4].map(packed) },
  {
    ...packingList,
    rows: [5, 6, 7, 8].map(packed),
    total: { name: 'All 8 boxes', count: '240', result: '32 kg' },
  },
  { ...cableTest, rows: [1, 2, 3, 4].map(tested) },
  {
    ...cableTest,
    rows: [5, 6, 7, 8].map(tested),
    total: { name: 'All 8 boxes', count: '240', result: '240' },
  },
];

const zoomSteps = [50, 75, 100, 125, 150];

type ToolProps = { name: string; Icon: LucideIcon; onClick?: () => void; disabled?: boolean };

const Tool = ({ name, Icon, onClick, disabled }: ToolProps) => (
  <Tooltip>
    <TooltipTrigger
      render={
        <ToolbarButton
          aria-label={name}
          disabled={disabled}
          onClick={onClick}
          render={<Button size="icon" variant="ghost" />}
        >
          <Icon aria-hidden="true" />
        </ToolbarButton>
      }
    />
    <TooltipPopup sideOffset={8}>{name}</TooltipPopup>
  </Tooltip>
);

const valueClassName = 'min-w-12 @max-2xs:min-w-8 text-center font-medium text-sm tabular-nums';

type StepProps = { value: number; onChange: (next: number) => void };

const PageTools = ({ value, onChange }: StepProps) => (
  <ToolbarGroup className="@max-sm:gap-0">
    <Tool
      Icon={ChevronLeftIcon}
      disabled={value === 1}
      name="Page back"
      onClick={() => onChange(value - 1)}
    />
    <p aria-live="polite" className={valueClassName}>
      <span className="sr-only">Page </span>
      {value} of {pages.length}
    </p>
    <Tool
      Icon={ChevronRightIcon}
      disabled={value === pages.length}
      name="Next page"
      onClick={() => onChange(value + 1)}
    />
  </ToolbarGroup>
);

const ZoomTools = ({ value, onChange }: StepProps) => {
  const smaller = zoomSteps.findLast((step) => step < value);
  const bigger = zoomSteps.find((step) => step > value);
  return (
    <ToolbarGroup className="@max-sm:ms-auto @max-sm:gap-0">
      <Tool
        Icon={MinusIcon}
        disabled={smaller === undefined}
        name="Smaller"
        onClick={() => onChange(smaller ?? value)}
      />
      <p aria-live="polite" className={valueClassName}>
        <span className="sr-only">Zoom </span>
        {value}%
      </p>
      <Tool
        Icon={PlusIcon}
        disabled={bigger === undefined}
        name="Bigger"
        onClick={() => onChange(bigger ?? value)}
      />
    </ToolbarGroup>
  );
};

type SheetProps = { page: Page; zoom: number };

const Sheet = ({ page: { title, count, result, rows, total }, zoom }: SheetProps) => (
  <div
    className="mx-auto min-h-84 w-84 rounded-xs bg-background p-7 shadow-xs/5 @max-sm:w-60 @max-sm:p-5"
    style={{ zoom: zoom / 100 }}
  >
    <p className="font-semibold text-lg leading-6">{title}</p>
    <p className="text-muted-foreground text-sm">PO-48213, patch cables, 3 m</p>
    <table className="mt-4 w-full text-sm tabular-nums">
      <thead className="text-muted-foreground text-xs">
        <tr className="h-8 border-b *:font-normal *:not-first:text-right">
          <th className="text-left" scope="col">
            Box
          </th>
          <th scope="col">{count}</th>
          <th scope="col">{result}</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr className="h-9 border-b last:border-b-0 *:not-first:text-right" key={row.name}>
            <td>{row.name}</td>
            <td>{row.count}</td>
            <td>{row.result}</td>
          </tr>
        ))}
      </tbody>
      {total && (
        <tfoot>
          <tr className="h-10 border-foreground/24 border-t font-semibold *:not-first:text-right">
            <td>{total.name}</td>
            <td>{total.count}</td>
            <td>{total.result}</td>
          </tr>
        </tfoot>
      )}
    </table>
  </div>
);

export function Toolbar9() {
  const [number, setNumber] = useState(2);
  const [zoom, setZoom] = useState(100);
  const page = pages.at(number - 1);

  return (
    <div className="@container flex h-100 w-full max-w-md flex-col overflow-hidden rounded-3xl border bg-foreground/8 p-2 pb-0">
      <TooltipProvider>
        <Toolbar aria-label="Document" className="shrink-0 @max-sm:gap-0">
          <PageTools onChange={setNumber} value={number} />
          <ToolbarSeparator className="@max-sm:hidden" />
          <ZoomTools onChange={setZoom} value={zoom} />
          <ToolbarGroup className="ms-auto @max-sm:hidden">
            <Tool Icon={DownloadIcon} name="Download" />
            <Tool Icon={PrinterIcon} name="Print" />
          </ToolbarGroup>
        </Toolbar>
      </TooltipProvider>
      {/* A new page starts at its top, so the scroll position goes with the old one. */}
      <ScrollArea className="flex-1" clampContentMinWidth={false} key={number}>
        <div className="py-4">{page && <Sheet page={page} zoom={zoom} />}</div>
      </ScrollArea>
    </div>
  );
}
