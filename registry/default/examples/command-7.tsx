'use client';

import {
  ArrowLeftIcon,
  ArrowUpRightIcon,
  ChevronRightIcon,
  PrinterIcon,
  TruckIcon,
  WarehouseIcon,
} from 'lucide-react';
import { type KeyboardEvent, useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import {
  Command,
  CommandEmpty,
  CommandInput,
  CommandItem,
  CommandList,
  CommandPanel,
} from '@/registry/default/ui/command';
import { Meter, MeterIndicator, MeterTrack } from '@/registry/default/ui/meter';

type Site = { label: string; free: number; share: number; title: string; note: string };
type StepName = 'actions' | 'sites';

const order = 'PO-48213';
const home = 'Dublin';

const sites: Site[] = [
  {
    label: 'Cork',
    free: 120,
    share: 20,
    title: 'In Cork on 16 December',
    note: 'Omar leaves Dublin at 9:00 and has space for 8 boxes',
  },
  {
    label: 'Galway',
    free: 210,
    share: 30,
    title: 'In Galway on 17 December',
    note: 'Omar leaves Dublin at 8:00 and has space for 12 boxes',
  },
  {
    label: 'Limerick',
    free: 0,
    share: 0,
    title: 'Limerick is full',
    note: 'The next free units come on 11 January',
  },
  {
    label: home,
    free: 80,
    share: 10,
    title: `${order} is in ${home}`,
    note: 'Pick another site to move it',
  },
];

const actions = [
  { id: 'open', label: 'Open', icon: ArrowUpRightIcon },
  { id: 'print', label: 'Print the label', icon: PrinterIcon },
  { id: 'move', label: 'Move to another site', icon: WarehouseIcon },
];

type Action = (typeof actions)[number];

const FreeUnits = ({ free, share }: Site) => (
  <>
    <span aria-hidden="true" className="w-24 @max-sm:w-16">
      <Meter render={<span />} value={share}>
        <MeterTrack className="h-1.5 rounded-full" render={<span />}>
          <MeterIndicator
            className="block rounded-full bg-muted-foreground/64 in-data-highlighted:bg-primary"
            render={<span />}
          />
        </MeterTrack>
      </Meter>
    </span>
    <span className="w-10 text-right tabular-nums">
      {free === 0 ? 'Full' : free}
      {free > 0 && <span className="sr-only"> units free</span>}
    </span>
  </>
);

const SiteRow = ({ site, onPick }: { site: Site; onPick: (site: Site) => void }) => (
  <CommandItem
    className="gap-3"
    disabled={site.free === 0 || site.label === home}
    onClick={() => onPick(site)}
    value={site}
  >
    <span className="min-w-0 flex-1 truncate">{site.label}</span>
    {site.label === home ? <span>It is here now</span> : <FreeUnits {...site} />}
  </CommandItem>
);

const WhatHappens = ({ site: { title, note } }: { site: Site }) => (
  <div
    aria-live="polite"
    className="mt-auto flex items-center gap-3 rounded-xl border bg-background not-dark:bg-clip-padding px-3 py-3 dark:bg-muted"
  >
    <TruckIcon aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />
    <div>
      <p className="font-medium text-sm leading-5">{title}</p>
      <p className="text-muted-foreground text-xs leading-4">{note}</p>
    </div>
  </div>
);

type SiteStepProps = { focus: boolean; onBack: () => void; onPick: (site: Site) => void };

const SiteStep = ({ focus, onBack, onPick }: SiteStepProps) => {
  const [shown, setShown] = useState(sites.at(0));
  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Backspace' && event.currentTarget.value === '') onBack();
  };

  return (
    <Command
      items={sites}
      onItemHighlighted={(site) => setShown(sites.find((other) => other === site))}
    >
      <div className="relative">
        <Button
          aria-label="Back to the order"
          className="absolute inset-y-0 start-2.5 z-10 my-auto"
          onClick={onBack}
          size="icon-sm"
          variant="outline"
        >
          <ArrowLeftIcon aria-hidden="true" />
        </Button>
        <CommandInput
          aria-label={`Move ${order} to which site?`}
          autoFocus={focus}
          className="*:data-[slot=autocomplete-input]:ps-12!"
          onKeyDown={handleKeyDown}
          placeholder={`Move ${order} to which site?`}
          startAddon={null}
        />
      </div>
      <CommandPanel>
        <div
          aria-hidden="true"
          className="flex h-7 items-center justify-between px-3 font-medium text-muted-foreground text-xs"
        >
          <span>Site</span>
          <span>Free units</span>
        </div>
        <CommandEmpty className="not-empty:ps-3">No site with that name</CommandEmpty>
        <CommandList>
          {(site: Site) => <SiteRow key={site.label} onPick={onPick} site={site} />}
        </CommandList>
      </CommandPanel>
      {shown !== undefined && <WhatHappens site={shown} />}
    </Command>
  );
};

type ActionStepProps = { goesTo: Site | null; onMove: () => void };

const ActionStep = ({ goesTo, onMove }: ActionStepProps) => (
  <Command items={actions}>
    <CommandInput
      aria-label={`What to do with ${order}?`}
      autoFocus
      placeholder={`What to do with ${order}?`}
    />
    <CommandPanel>
      <CommandEmpty>Nothing with that name</CommandEmpty>
      <CommandList>
        {({ id, label, icon: Icon }: Action) => (
          <CommandItem key={id} onClick={id === 'move' ? onMove : undefined} value={id}>
            <Icon aria-hidden="true" />
            <span className="min-w-0 flex-1 truncate">{label}</span>
            {id === 'move' && (
              <>
                <span className="text-muted-foreground text-xs">{goesTo?.label}</span>
                <ChevronRightIcon aria-hidden="true" />
              </>
            )}
          </CommandItem>
        )}
      </CommandList>
    </CommandPanel>
    {goesTo !== null && <WhatHappens site={goesTo} />}
  </Command>
);

export function Command7() {
  // The field takes the focus only after a step, so the page does not jump on load.
  const [step, setStep] = useState<{ name: StepName; focus: boolean }>({
    name: 'sites',
    focus: false,
  });
  const [goesTo, setGoesTo] = useState<Site | null>(null);
  const goTo = (name: StepName) => setStep({ name, focus: true });
  const handlePick = (site: Site) => {
    setGoesTo(site);
    goTo('actions');
  };

  return (
    <div className="@container flex min-h-93 w-full max-w-md flex-col gap-1 rounded-3xl border bg-card not-dark:bg-clip-padding p-2 text-card-foreground shadow-lg/5 sm:min-h-85">
      {step.name === 'sites' ? (
        <SiteStep focus={step.focus} onBack={() => goTo('actions')} onPick={handlePick} />
      ) : (
        <ActionStep goesTo={goesTo} onMove={() => goTo('sites')} />
      )}
    </div>
  );
}
