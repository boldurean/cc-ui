import type { ReactNode } from 'react';
import { Button } from '@/registry/default/ui/button';
import { SelectButton } from '@/registry/default/ui/select';
import { BoldIcon, ChevronDownIcon, ItalicIcon, PrinterIcon } from 'lucide-react';
import { cn } from 'cn';

const Bar = ({ className }: { className: string }) => (
  <span className={cn('absolute h-1.25 rounded-xs bg-foreground/12', className)} />
);

const Page = ({ dim = false, children }: { dim?: boolean; children: ReactNode }) => (
  <>
    <Bar className="top-3 left-3 w-12" />
    <Bar className="top-7.5 inset-x-3" />
    <Bar className="top-11 inset-x-3" />
    <Bar className="top-14.5 inset-x-3" />
    <Bar className="top-18 inset-x-3" />
    {dim ? <span className="absolute inset-0 bg-black/12 dark:bg-black/40" /> : null}
    {children}
  </>
);

const Sheet = ({ className, children }: { className: string; children?: ReactNode }) => (
  <span className={cn('absolute border bg-popover shadow-md/8', className)}>{children}</span>
);

const Line = ({ children }: { children: ReactNode }) => (
  <span className="flex items-center gap-2">{children}</span>
);

const Controls = ({ className, children }: { className?: string; children: ReactNode }) => (
  <span
    className={cn('absolute inset-x-3 inset-y-0 flex flex-col justify-center gap-2', className)}
  >
    {children}
  </span>
);

const plate = 'rounded-lg border bg-popover shadow-xs/5';
const chosen = 'rounded-md bg-background shadow-sm/5 dark:bg-input';

export const choicePictures: Record<string, ReactNode> = {
  popover: (
    <Page>
      <Sheet className="top-2 right-3 h-3.5 w-12 rounded-sm shadow-none" />
      <Sheet className="top-7 right-3 h-12 w-18 rounded-md">
        <Bar className="top-2 left-2 w-10" />
        <Bar className="top-5 inset-x-2" />
        <Bar className="top-8 left-2 w-8" />
      </Sheet>
    </Page>
  ),
  select: (
    <Controls>
      <SelectButton className="min-w-0">Dublin</SelectButton>
    </Controls>
  ),
  tooltip: (
    <Controls className="items-center gap-1.5">
      <span className={cn(plate, 'rounded-md px-2 py-0.5')}>Print</span>
      <Button aria-label="Print" variant="outline" size="icon-sm">
        <PrinterIcon />
      </Button>
    </Controls>
  ),
  'preview-card': (
    <Controls className="gap-1.5">
      <span className="text-docs-ink underline underline-offset-4">PO-48213</span>
      <span className={cn(plate, 'px-2.5 py-1.5')}>
        24 parts
        <span className="block text-muted-foreground">Arrives today</span>
      </span>
    </Controls>
  ),
  menu: (
    <Controls>
      <span className={cn(plate, 'flex flex-col p-1 *:px-2 *:py-0.75')}>
        <span className="rounded-md bg-accent">Duplicate</span>
        <span>Export</span>
        <span className="text-destructive-foreground">Delete</span>
      </span>
    </Controls>
  ),
  tabs: (
    <>
      <span className="absolute inset-x-3 top-2 flex gap-3 border-b *:pb-1.5">
        <span className="-mb-px border-b border-primary">Parts</span>
        <span className="text-muted-foreground">History</span>
      </span>
      <Bar className="inset-x-3 top-11" />
      <Bar className="inset-x-3 top-14.5" />
      <Bar className="inset-x-3 top-18" />
    </>
  ),
  'segmented-control': (
    <Controls>
      <span className="flex rounded-lg bg-muted p-0.5 text-center *:flex-1 *:py-1">
        <span className={chosen}>Day</span>
        <span className="text-muted-foreground">Week</span>
      </span>
    </Controls>
  ),
  'toggle-group': (
    <Controls className="flex-row items-center">
      <span className="flex size-8 items-center justify-center rounded-lg bg-foreground/12">
        <BoldIcon className="size-4" />
      </span>
      <span className="flex size-8 items-center justify-center rounded-lg">
        <ItalicIcon className="size-4" />
      </span>
    </Controls>
  ),
  accordion: (
    <Controls className="gap-0 divide-y *:flex *:items-center *:justify-between *:py-1.25">
      {['Delivery', 'Returns', 'Warranty'].map((title) => (
        <span key={title}>
          {title}
          <ChevronDownIcon className="size-3.5 text-muted-foreground" />
        </span>
      ))}
    </Controls>
  ),
  collapsible: (
    <Controls>
      <Line>
        Show details
        <ChevronDownIcon className="size-3.5 text-muted-foreground" />
      </Line>
    </Controls>
  ),
};
