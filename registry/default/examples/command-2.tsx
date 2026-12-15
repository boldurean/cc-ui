'use client';

import {
  Command,
  CommandEmpty,
  CommandInput,
  CommandItem,
  CommandList,
  CommandPanel,
} from '@/registry/default/ui/command';

const actions = [
  'New order',
  'Count stock',
  'Receive a delivery',
  'Move equipment',
  'Print labels',
  'Invite someone',
];

export function Command2() {
  return (
    <div className="flex min-h-88.5 w-full max-w-md flex-col gap-1 rounded-3xl border bg-card not-dark:bg-clip-padding p-2 text-card-foreground shadow-lg/5 sm:min-h-82.5">
      <Command items={actions}>
        <CommandInput
          aria-label="Find an action"
          autoFocus={false}
          className="*:data-[slot=autocomplete-input]:ps-3!"
          placeholder="Type what you need"
          startAddon={null}
        />
        <CommandPanel>
          <CommandEmpty className="not-empty:ps-3">Nothing with that name</CommandEmpty>
          <CommandList>
            {(action: string) => (
              <CommandItem key={action} value={action}>
                {action}
              </CommandItem>
            )}
          </CommandList>
        </CommandPanel>
      </Command>
    </div>
  );
}
