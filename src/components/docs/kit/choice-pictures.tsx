import type { ReactNode } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Checkbox } from '@/registry/default/ui/checkbox';
import { Input } from '@/registry/default/ui/input';
import { Meter, MeterIndicator, MeterTrack } from '@/registry/default/ui/meter';
import { Progress, ProgressIndicator, ProgressTrack } from '@/registry/default/ui/progress';
import { SelectButton } from '@/registry/default/ui/select';
import { Slider } from '@/registry/default/ui/slider';
import { Switch } from '@/registry/default/ui/switch';
import {
  BoldIcon,
  ChevronDownIcon,
  CircleCheckIcon,
  InfoIcon,
  ItalicIcon,
  MinusIcon,
  PlusIcon,
  PrinterIcon,
} from 'lucide-react';
import { cn } from 'cn';

// One small picture per component for the page that helps people choose. What opens over a page is
// drawn in plain shapes, at the size of a stamp. Controls are our own components.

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

const Action = ({ className }: { className: string }) => (
  <span className={cn('absolute h-2.5 w-6 rounded-xs bg-primary', className)} />
);

const Line = ({ children }: { children: ReactNode }) => (
  <span className="flex items-center gap-2">{children}</span>
);

const Drawing = ({ children }: { children: ReactNode }) => (
  <svg aria-hidden="true" className="absolute inset-0 m-auto fill-none" viewBox="0 0 152 72">
    {children}
  </svg>
);

const parts = [
  { part: 52, from: 0, color: 'stroke-(--chart-petrol)' },
  { part: 30, from: 52, color: 'stroke-(--chart-orange)' },
  { part: 18, from: 82, color: 'stroke-(--chart-amber)' },
];

const rows = [
  { site: 'Dublin', tickets: 318 },
  { site: 'Leeds', tickets: 181 },
  { site: 'Cork', tickets: 103 },
];

const Controls = ({ className, children }: { className?: string; children: ReactNode }) => (
  <span
    className={cn('absolute inset-x-3 inset-y-0 flex flex-col justify-center gap-2', className)}
  >
    {children}
  </span>
);

const Radio = ({ on = false }: { on?: boolean }) => (
  <span
    className={cn(
      'size-4 rounded-full border border-input bg-background',
      on && 'border-[4.5px] border-primary'
    )}
  />
);

const plate = 'rounded-lg border bg-popover shadow-xs/5';
const chosen = 'rounded-md bg-background shadow-sm/5 dark:bg-input';

export const choicePictures: Record<string, ReactNode> = {
  dialog: (
    <Page dim>
      <Sheet className="inset-x-9 inset-y-4.5 rounded-lg">
        <Bar className="top-2 left-2 w-8" />
        <Bar className="top-5 inset-x-2 h-2.25" />
        <Action className="right-2 bottom-2" />
      </Sheet>
    </Page>
  ),
  sheet: (
    <Page dim>
      <Sheet className="inset-y-0 -right-px w-18">
        <Bar className="top-3 left-2 w-8" />
        <Bar className="top-6 inset-x-2" />
        <Bar className="top-9 inset-x-2" />
        <Bar className="top-12 inset-x-2" />
        <Action className="right-2 bottom-2" />
      </Sheet>
    </Page>
  ),
  drawer: (
    <Sheet className="top-2 -bottom-2 left-1/2 w-13 -translate-x-1/2 rounded-lg shadow-none">
      <Bar className="top-2 inset-x-1.5" />
      <Bar className="top-4.5 inset-x-1.5" />
      <Sheet className="top-8.5 -inset-x-px bottom-0 rounded-lg">
        <span className="absolute top-1 left-1/2 h-0.75 w-3.5 -translate-x-1/2 rounded-full bg-foreground/20" />
        <Bar className="top-3.5 inset-x-1.5" />
        <Action className="top-7 right-1.5 left-1.5 w-auto" />
      </Sheet>
    </Sheet>
  ),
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
  'alert-dialog': (
    <Page dim>
      <Sheet className="inset-x-8 inset-y-6 rounded-lg">
        <Bar className="top-2 left-2 w-13" />
        <Bar className="right-9.5 bottom-2 h-2.5 w-6" />
        <Action className="right-2 bottom-2 bg-destructive" />
      </Sheet>
    </Page>
  ),
  switch: (
    <Controls>
      <span className="flex items-center justify-between">
        Alerts
        <Switch defaultChecked />
      </span>
    </Controls>
  ),
  checkbox: (
    <Controls>
      <Line>
        <Checkbox defaultChecked />
        Laptop
      </Line>
      <Line>
        <Checkbox />
        Dock
      </Line>
    </Controls>
  ),
  'radio-group': (
    <Controls>
      <Line>
        <Radio on />
        Dublin
      </Line>
      <Line>
        <Radio />
        Leeds
      </Line>
    </Controls>
  ),
  select: (
    <Controls>
      <SelectButton className="min-w-0">Dublin</SelectButton>
    </Controls>
  ),
  combobox: (
    <Controls className="justify-start gap-1 pt-3.5">
      <Input className="border-ring ring-[3px] ring-ring/24" defaultValue="Pat" />
      <span className={cn(plate, 'px-2.5 py-1.5 whitespace-nowrap')}>Patch cable</span>
    </Controls>
  ),
  autocomplete: (
    <Controls>
      <Input aria-hidden="true" placeholder="Search" />
    </Controls>
  ),
  toast: (
    <Page>
      <Sheet className="right-2 bottom-2 flex items-center gap-1.5 rounded-lg px-2 py-1.5">
        <CircleCheckIcon className="size-3.5 text-success" />
        Saved
      </Sheet>
    </Page>
  ),
  alert: (
    <Page>
      <span className="absolute inset-x-3 top-6.5 flex items-center gap-1.5 rounded-lg border border-info/24 bg-background px-2 py-1.5">
        <InfoIcon className="size-3.5 text-info" />
        Work tonight
      </span>
    </Page>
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
  skeleton: (
    <Controls>
      <span className="flex items-center gap-2.5">
        <span className="size-8 rounded-full bg-foreground/10" />
        <span className="flex flex-1 flex-col gap-2 *:h-2 *:rounded-xs *:bg-foreground/10">
          <span />
          <span className="w-3/5" />
        </span>
      </span>
    </Controls>
  ),
  spinner: (
    <Controls className="items-center">
      <Button loading size="sm">
        Save changes
      </Button>
    </Controls>
  ),
  progress: (
    <Controls>
      38 of 50
      <Progress aria-hidden="true" value={76}>
        <ProgressTrack>
          <ProgressIndicator />
        </ProgressTrack>
      </Progress>
    </Controls>
  ),
  meter: (
    <Controls>
      18 of 42 units
      <Meter aria-hidden="true" value={43}>
        <MeterTrack>
          <MeterIndicator />
        </MeterTrack>
      </Meter>
    </Controls>
  ),
  'number-field': (
    <Controls>
      <span className={cn(plate, 'flex h-8 items-center justify-between px-2.5')}>
        <MinusIcon className="size-3.5" />
        <span className="tabular-nums">3</span>
        <PlusIcon className="size-3.5" />
      </span>
    </Controls>
  ),
  slider: (
    <Controls className="**:min-w-0!">
      <Slider aria-label="Brightness" defaultValue={60} />
    </Controls>
  ),
  input: (
    <Controls>
      <Input defaultValue="PO-48213" />
    </Controls>
  ),
  'line-chart': (
    <Drawing>
      <path d="M8 60H144" className="stroke-foreground/12" />
      <path
        d="M8 50 35 40 62 45 90 27 117 31 144 12"
        className="stroke-(--chart-petrol) stroke-2"
      />
    </Drawing>
  ),
  'bar-chart': (
    <Drawing>
      <path d="M8 60H144" className="stroke-foreground/12" />
      <path
        d="M26 60V12M59 60V28M93 60V36M126 60V46"
        className="stroke-(--chart-petrol) stroke-18"
      />
    </Drawing>
  ),
  // Each part is a piece of a circle that is 100 units long, turned to where the last one ends.
  'pie-chart': (
    <Drawing>
      {parts.map(({ part, from, color }) => (
        <circle
          className={cn('stroke-14', color)}
          cx="76"
          cy="36"
          key={color}
          pathLength={100}
          r="22"
          strokeDasharray={`${part - 2} 100`}
          strokeDashoffset={-from}
        />
      ))}
    </Drawing>
  ),
  table: (
    <Controls className="gap-0">
      {rows.map(({ site, tickets }) => (
        <span className="flex justify-between border-b py-1 last:border-0" key={site}>
          {site}
          <span className="tabular-nums">{tickets}</span>
        </span>
      ))}
    </Controls>
  ),
};
