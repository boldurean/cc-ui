'use client';

import { ServerIcon } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import {
  Command,
  CommandCollection,
  CommandEmpty,
  CommandFooter,
  CommandGroup,
  CommandGroupLabel,
  CommandInput,
  CommandItem,
  CommandList,
  CommandPanel,
} from '@/registry/default/ui/command';
import { Kbd } from '@/registry/default/ui/kbd';
import { Loader } from '@/registry/default/ui/loader';

type Part = { id: string; name: string; price: number };
type Group = { name: string; items: Part[] };

const parts: Part[] = [
  { id: 'SR-110', name: 'Rack server, 1U', price: 3420 },
  { id: 'SR-220', name: 'Rack server, 2U', price: 5800 },
  { id: 'SR-440', name: 'GPU server, 4U', price: 38000 },
  { id: 'SR-420', name: 'Storage server, 4U', price: 9600 },
];
const answerTime = 2500;
const rowsInView = 3;

const find = (text: string) => {
  const word = text.trim().toLowerCase();
  return parts.filter(({ id, name }) => `${id} ${name}`.toLowerCase().includes(word));
};

const countOf = (found: Part[]) =>
  found.length > rowsInView ? `First ${rowsInView} of ${found.length}` : `${found.length} found`;

const PartRow = ({ id, name, price }: Part) => (
  <CommandItem className="h-14 sm:h-14" value={name}>
    <ServerIcon aria-hidden="true" />
    <span className="min-w-0 flex-1">
      <span className="block font-medium text-sm leading-5">{name}</span>
      <span className="block text-muted-foreground text-xs leading-4">{id}</span>
    </span>
    <span className="shrink-0 text-sm tabular-nums">€{price.toLocaleString('en')}</span>
  </CommandItem>
);

const Results = () => (
  <>
    <CommandEmpty>No parts match</CommandEmpty>
    <CommandList>
      {({ name, items }: Group) => (
        <CommandGroup items={items} key={name}>
          <CommandGroupLabel>{name}</CommandGroupLabel>
          <CommandCollection>
            {(part: Part) => <PartRow key={part.id} {...part} />}
          </CommandCollection>
        </CommandGroup>
      )}
    </CommandList>
  </>
);

export function Loader14() {
  const [text, setText] = useState('SR-4');
  // The list still shows the answer to the letters typed before.
  const [asked, setAsked] = useState('SR-');
  const waiting = text !== asked;
  const found = find(asked);
  const groups = found.length === 0 ? [] : [{ name: 'Parts', items: found.slice(0, rowsInView) }];

  useEffect(() => {
    const answer = window.setTimeout(() => setAsked(text), answerTime);
    return () => window.clearTimeout(answer);
  }, [text]);

  return (
    <div className="relative flex w-full max-w-md flex-col gap-1 rounded-3xl border bg-card not-dark:bg-clip-padding p-2 text-card-foreground shadow-lg/5">
      <Command items={groups} mode="none" onValueChange={setText} value={text}>
        <div className="relative">
          <CommandInput
            aria-label="Find parts"
            autoFocus={false}
            className="*:data-[slot=autocomplete-input]:pe-11!"
            onKeyDown={({ key }) => key === 'Escape' && setText('')}
            placeholder="Name or number of a part"
          />
          {waiting && (
            <Loader
              aria-hidden="true"
              className="absolute inset-y-0 end-4 text-foreground"
              size="compact"
            />
          )}
        </div>
        <CommandPanel className={`h-52 transition-opacity ${waiting ? 'opacity-64' : ''}`}>
          <Results />
        </CommandPanel>
      </Command>
      <CommandFooter className="-mx-2 mt-1 -mb-2 h-12 rounded-b-[calc(var(--radius-3xl)-1px)] ps-5 pe-3">
        <p aria-live="polite">{waiting ? 'Looking through 1,284 parts' : countOf(found)}</p>
        <Button onClick={() => setText('')} size="xs" variant="ghost">
          <Kbd>esc</Kbd>
          Clear
        </Button>
      </CommandFooter>
    </div>
  );
}
