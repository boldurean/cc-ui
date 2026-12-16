'use client';

import {
  Command,
  CommandEmpty,
  CommandInput,
  CommandItem,
  CommandList,
} from '@/registry/default/ui/command';

type Item = { value: string; label: string };

const items: Item[] = [
  { value: 'calendar', label: 'Calendar' },
  { value: 'calculator', label: 'Calculator' },
  { value: 'notes', label: 'Notes' },
];

export const CommandStandalone = () => (
  <div className="w-full max-w-sm">
    <Command items={items} open>
      <CommandInput aria-label="Search apps" autoFocus={false} placeholder="Search for apps…" />
      <CommandEmpty>No results found.</CommandEmpty>
      <CommandList>
        {(item: Item) => (
          <CommandItem key={item.value} value={item.value}>
            {item.label}
          </CommandItem>
        )}
      </CommandList>
    </Command>
  </div>
);
