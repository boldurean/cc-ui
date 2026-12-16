'use client';

import { CheckIcon, ListIcon, MinusIcon, PlusIcon, ScanBarcodeIcon } from 'lucide-react';
import { useState } from 'react';
import {
  Command,
  CommandEmpty,
  CommandInput,
  CommandItem,
  CommandList,
  CommandPanel,
} from '@/registry/default/ui/command';

const scannedCode = '4 012345 482040';
const part = { name: 'Patch cable, 3 m', id: 'PC-204', place: 'Dublin, shelf B4', stock: 340 };

const actions = [
  { label: 'Take some', icon: MinusIcon, change: -10, note: '−10' },
  { label: 'Put some back', icon: PlusIcon, change: 10, note: '+10' },
  { label: 'Count this shelf', icon: ListIcon, change: 0, note: '' },
];

type Action = (typeof actions)[number];

const withoutSpaces = (text: string) => text.replaceAll(' ', '');

const CableDrawing = () => (
  <svg
    aria-hidden="true"
    className="h-13 w-14 fill-none stroke-[1.5] stroke-muted-foreground"
    strokeLinecap="round"
    strokeLinejoin="round"
    viewBox="0 0 56 52"
  >
    <path d="M17 45H27C39 45 46 36 46 26A18 18 0 1 0 28 44" />
    <circle cx="28" cy="26" r="14" />
    <circle cx="28" cy="26" r="10" />
    <path className="fill-background" d="M4 40.5h13v9H4zM36 23h12v6H36z" />
    <path d="M4 43.5h4M4 46.5h4" />
  </svg>
);

const PartCard = ({ stock }: { stock: number }) => (
  <div className="mt-1 flex items-center gap-4 rounded-xl border bg-background not-dark:bg-clip-padding py-3.75 ps-3.75 pe-4 dark:bg-muted">
    <div className="grid size-18 shrink-0 place-items-center rounded-lg bg-muted @max-sm:hidden">
      <CableDrawing />
    </div>
    <div className="min-w-0 flex-1 text-muted-foreground text-sm leading-5">
      <p className="font-semibold text-base text-foreground leading-6">{part.name}</p>
      <p>{part.id}</p>
      <p>{part.place}</p>
    </div>
    <p className="shrink-0 text-right">
      <output className="block font-bold text-2xl leading-7 tabular-nums">{stock}</output>
      <span className="text-muted-foreground text-xs">on the shelf</span>
    </p>
  </div>
);

const Scanned = () => (
  <p className="pointer-events-none absolute inset-y-0 end-3 flex items-center gap-1.5 font-medium text-sm text-success-foreground">
    <CheckIcon aria-hidden="true" className="size-4" />
    <span className="@max-sm:sr-only">Scanned</span>
  </p>
);

const ActionRow = ({ action, onRun }: { action: Action; onRun: () => void }) => (
  <CommandItem onClick={onRun} value={action}>
    <action.icon aria-hidden="true" />
    <span className="min-w-0 flex-1 truncate">{action.label}</span>
    <span className="text-muted-foreground tabular-nums">{action.note}</span>
  </CommandItem>
);

export function Command8() {
  const [code, setCode] = useState(scannedCode);
  const [stock, setStock] = useState(part.stock);
  const found = withoutSpaces(code) === withoutSpaces(scannedCode);

  return (
    <div className="@container flex min-h-87.5 w-full max-w-md flex-col gap-1 rounded-3xl border bg-card not-dark:bg-clip-padding p-2 text-card-foreground shadow-lg/5 sm:min-h-84.5">
      <Command items={found ? actions : []} mode="none" onValueChange={setCode} value={code}>
        <div className="relative">
          <CommandInput
            aria-label="Code of the part"
            autoFocus={false}
            className="*:data-[slot=autocomplete-input]:pe-10 @sm:*:data-[slot=autocomplete-input]:pe-26"
            inputMode="numeric"
            placeholder="e.g. 4 012345 482040"
            startAddon={<ScanBarcodeIcon className="mx-0! size-5 text-muted-foreground" />}
          />
          {found && <Scanned />}
        </div>
        {found && <PartCard stock={stock} />}
        <CommandPanel>
          {found && (
            <p className="flex h-7 items-center px-3 font-medium text-muted-foreground text-xs">
              What to do
            </p>
          )}
          <CommandEmpty>
            {code === '' ? 'Scan a code or type its number' : 'No part with this code yet'}
          </CommandEmpty>
          <CommandList>
            {(action: Action) => (
              <ActionRow
                action={action}
                key={action.label}
                onRun={() => setStock(Math.max(0, stock + action.change))}
              />
            )}
          </CommandList>
        </CommandPanel>
      </Command>
    </div>
  );
}
