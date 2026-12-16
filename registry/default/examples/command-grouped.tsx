'use client';

import { Fragment } from 'react';
import {
  Command,
  CommandCollection,
  CommandEmpty,
  CommandGroup,
  CommandGroupLabel,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from '@/registry/default/ui/command';

type Item = { value: string; label: string };

type Group = { value: string; items: Item[] };

const groupedItems: Group[] = [
  {
    value: 'Suggestions',
    items: [
      { value: 'calendar', label: 'Calendar' },
      { value: 'calculator', label: 'Calculator' },
    ],
  },
  {
    value: 'Commands',
    items: [
      { value: 'clipboard', label: 'Clipboard history' },
      { value: 'settings', label: 'System settings' },
    ],
  },
];

export const CommandGrouped = () => (
  <div className="w-full max-w-sm">
    <Command items={groupedItems}>
      <CommandInput
        aria-label="Search apps and commands"
        autoFocus={false}
        placeholder="Search for apps and commands…"
      />
      <CommandEmpty>No results found.</CommandEmpty>
      <CommandList>
        {(group: Group, index: number) => (
          <Fragment key={group.value}>
            <CommandGroup items={group.items}>
              <CommandGroupLabel>{group.value}</CommandGroupLabel>
              <CommandCollection>
                {(item: Item) => (
                  <CommandItem key={item.value} value={item.value}>
                    {item.label}
                  </CommandItem>
                )}
              </CommandCollection>
            </CommandGroup>
            {index < groupedItems.length - 1 && <CommandSeparator />}
          </Fragment>
        )}
      </CommandList>
    </Command>
  </div>
);
