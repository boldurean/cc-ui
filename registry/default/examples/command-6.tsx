'use client';

import {
  ArrowUpRightIcon,
  CheckIcon,
  ChevronRightIcon,
  CopyIcon,
  type LucideIcon,
  MessageSquareIcon,
  PrinterIcon,
  Undo2Icon,
  WarehouseIcon,
  XIcon,
} from 'lucide-react';
import { type KeyboardEvent, useState } from 'react';
import { type CopyState, useCopy } from '@/registry/default/hooks/use-copy';
import {
  Command,
  CommandCollection,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandPanel,
  CommandSeparator,
  CommandShortcut,
} from '@/registry/default/ui/command';

type Action = { id: string; label: string; icon: LucideIcon; keys?: string; code?: string };
type Group = { name: string; items: Action[] };

const order = 'PO-48213';

const everyday: Group = {
  name: 'Everyday',
  items: [
    { id: 'open', label: 'Open', icon: ArrowUpRightIcon, keys: '⌥O', code: 'KeyO' },
    { id: 'copy', label: 'Copy the number', icon: CopyIcon, keys: '⌥C', code: 'KeyC' },
    { id: 'print', label: 'Print the label', icon: PrinterIcon, keys: '⌥P', code: 'KeyP' },
    {
      id: 'write',
      label: 'Write to the engineer',
      icon: MessageSquareIcon,
      keys: '⌥M',
      code: 'KeyM',
    },
    { id: 'move', label: 'Move to another site', icon: WarehouseIcon },
  ],
};

const cancel: Group = {
  name: 'Cancel',
  items: [{ id: 'cancel', label: 'Cancel the order', icon: XIcon }],
};

const bringBack: Group = {
  name: 'Cancel',
  items: [{ id: 'cancel', label: 'Bring the order back', icon: Undo2Icon }],
};

const dangerTone =
  'text-destructive-foreground data-highlighted:text-destructive-foreground [&>svg]:text-destructive-foreground data-highlighted:[&>svg]:text-destructive-foreground';

type ActionEndProps = { action: Action; copyState: CopyState };

const ActionEnd = ({ action, copyState }: ActionEndProps) => {
  if (action.id === 'move') return <ChevronRightIcon aria-hidden="true" />;
  if (action.id === 'copy' && copyState !== 'idle') {
    return (
      <span className="flex items-center gap-1.5 text-muted-foreground text-xs">
        {copyState === 'copied' && <CheckIcon aria-hidden="true" className="size-3.5" />}
        {copyState === 'copied' ? 'Copied' : 'Not copied'}
      </span>
    );
  }
  return <CommandShortcut>{action.keys}</CommandShortcut>;
};

type ActionRowProps = ActionEndProps & { onRun: (id: string) => void };

const ActionRow = ({ action, copyState, onRun }: ActionRowProps) => (
  <CommandItem
    className={action.icon === XIcon ? dangerTone : undefined}
    onClick={() => onRun(action.id)}
    value={action}
  >
    <action.icon aria-hidden="true" />
    <span className="min-w-0 flex-1 truncate">{action.label}</span>
    <ActionEnd action={action} copyState={copyState} />
  </CommandItem>
);

const OrderChip = ({ canceled }: { canceled: boolean }) => (
  <span
    className={`rounded-md border bg-muted px-1.75 py-0.5 font-medium text-sm leading-5 ${canceled ? 'text-muted-foreground line-through' : 'text-foreground'}`}
  >
    {order}
  </span>
);

export function Command6() {
  const { copy, state } = useCopy();
  const [canceled, setCanceled] = useState(false);
  const handlers: Record<string, () => void> = {
    copy: () => void copy(order),
    cancel: () => setCanceled(!canceled),
  };
  const run = (id: string) => handlers[id]?.();
  const handleKeyDown = (event: KeyboardEvent) => {
    const action = everyday.items.find(({ code }) => code === event.code);
    if (!event.altKey || action === undefined) return;
    event.preventDefault();
    run(action.id);
  };

  return (
    <div className="relative flex min-h-93.5 w-full max-w-md flex-col gap-1 rounded-3xl border bg-card not-dark:bg-clip-padding p-2 text-card-foreground shadow-lg/5 sm:min-h-87.5">
      <Command items={[everyday, canceled ? bringBack : cancel]}>
        <CommandInput
          aria-label={`What to do with ${order}?`}
          autoFocus={false}
          className="*:data-[slot=autocomplete-input]:ps-26!"
          onKeyDown={handleKeyDown}
          placeholder="What to do?"
          startAddon={<OrderChip canceled={canceled} />}
        />
        <CommandPanel>
          <CommandEmpty className="not-empty:ps-3">Nothing with that name</CommandEmpty>
          <CommandList>
            {({ name, items }: Group) => (
              <CommandGroup className="group/actions" items={items} key={name}>
                <CommandSeparator className="group-first/actions:hidden" />
                <CommandCollection>
                  {(action: Action) => (
                    <ActionRow action={action} copyState={state} key={action.id} onRun={run} />
                  )}
                </CommandCollection>
              </CommandGroup>
            )}
          </CommandList>
        </CommandPanel>
      </Command>
      <output className="sr-only">{canceled && `${order} is canceled`}</output>
    </div>
  );
}
