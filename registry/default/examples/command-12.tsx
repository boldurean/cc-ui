'use client';

import { FileTextIcon, type LucideIcon, PackageIcon } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import {
  Command,
  CommandCollection,
  CommandEmpty,
  CommandGroup,
  CommandGroupLabel,
  CommandInput,
  CommandItem,
  CommandList,
  CommandPanel,
} from '@/registry/default/ui/command';
import { Loader } from '@/registry/default/ui/loader';

type Part = { id: string; name: string; note: string; icon: LucideIcon };
type Group = { name: string; items: Part[] };

const ours: Part[] = [
  { id: 'own-firewall', name: 'Firewall', note: '€1,850', icon: PackageIcon },
  { id: 'own-license', name: 'Firewall license', note: '1 year', icon: FileTextIcon },
  { id: 'own-patch', name: 'Patch cable, 3 m', note: '€4', icon: PackageIcon },
  { id: 'own-rail', name: 'Rail kit, 2U', note: '€5', icon: PackageIcon },
];

const theirs: Part[] = [
  { id: 'north-small', name: 'Firewall, 1 Gbit', note: '€1,790', icon: PackageIcon },
  { id: 'north-large', name: 'Firewall, 10 Gbit', note: '€4,200', icon: PackageIcon },
  { id: 'north-license', name: 'Firewall license', note: '3 years', icon: FileTextIcon },
  { id: 'north-patch', name: 'Patch cable, 5 m', note: '€6', icon: PackageIcon },
  { id: 'north-rail', name: 'Rail kit, 4U', note: '€24', icon: PackageIcon },
];

const supplier = 'At Northlink';
const answerTime = 5000;

const find = (parts: Part[], query: string) =>
  parts.filter(({ name }) => name.toLowerCase().includes(query.toLowerCase()));

const toGroups = (query: string, waiting: boolean): Group[] =>
  [
    { name: 'In our stock', items: find(ours, query).slice(0, 2) },
    { name: supplier, items: waiting ? [] : find(theirs, query).slice(0, 3) },
  ].filter(({ items }) => items.length > 0);

const allGroups = toGroups('', false);

const PartRow = ({ part }: { part: Part }) => (
  <CommandItem value={part}>
    <part.icon aria-hidden="true" />
    <span className="min-w-0 flex-1 truncate">{part.name}</span>
    <span className="shrink-0 text-muted-foreground text-xs tabular-nums">{part.note}</span>
  </CommandItem>
);

// Stands where the parts of the supplier come, under the same label.
const NoOffers = ({ waiting }: { waiting: boolean }) => (
  <div className="flex min-h-0 flex-1 flex-col pt-1.5">
    <p className="flex h-7 shrink-0 items-center px-3 font-medium text-muted-foreground text-xs">
      {supplier}
    </p>
    {waiting ? (
      <Loader className="flex-1" label="Asking the supplier" showLabel />
    ) : (
      <p className="px-3 py-3.5 text-muted-foreground text-sm leading-5">No part with that name</p>
    )}
  </div>
);

const Results = ({ onAskAgain }: { onAskAgain: () => void }) => (
  <CommandList>
    {({ name, items }: Group) => (
      <CommandGroup items={items} key={name}>
        <div className="flex h-7 items-center justify-between pe-1">
          <CommandGroupLabel>{name}</CommandGroupLabel>
          {name === supplier && (
            <Button
              className="text-muted-foreground"
              onClick={onAskAgain}
              size="xs"
              variant="ghost"
            >
              Ask again
            </Button>
          )}
        </div>
        <CommandCollection>
          {(part: Part) => <PartRow key={part.id} part={part} />}
        </CommandCollection>
      </CommandGroup>
    )}
  </CommandList>
);

export function Command12() {
  const field = useRef<HTMLInputElement>(null);
  const [text, setText] = useState('firewall');
  const [answered, setAnswered] = useState<string | null>(null);
  const waiting = answered !== text;
  const groups = toGroups(text.trim(), waiting);
  const hasOffers = groups.some(({ name }) => name === supplier);

  // Stands in for a slow supplier. Every new letter asks again.
  useEffect(() => {
    if (!waiting) return undefined;
    const answer = window.setTimeout(() => setAnswered(text), answerTime);
    return () => window.clearTimeout(answer);
  }, [text, waiting]);

  // The button goes away while the supplier looks, so the focus moves to the field.
  const askAgain = () => {
    setAnswered(null);
    field.current?.focus();
  };

  return (
    <div className="relative flex h-94 w-full max-w-82 flex-col gap-1 rounded-3xl border bg-card not-dark:bg-clip-padding p-2 text-card-foreground shadow-lg/5 sm:h-89">
      <Command filteredItems={groups} items={allGroups} onValueChange={setText} value={text}>
        <CommandInput
          aria-label="Find parts in our stock and at Northlink"
          autoFocus={false}
          placeholder="Name of a part"
          ref={field}
        />
        <CommandPanel>
          <CommandEmpty>{waiting ? 'Not in our stock' : 'No part with that name'}</CommandEmpty>
          <Results onAskAgain={askAgain} />
        </CommandPanel>
        {(waiting || (groups.length > 0 && !hasOffers)) && <NoOffers waiting={waiting} />}
      </Command>
    </div>
  );
}
