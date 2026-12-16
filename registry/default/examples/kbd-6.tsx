'use client';

import {
  ArrowDownIcon,
  ArrowUpIcon,
  type LucideIcon,
  PackageIcon,
  SearchIcon,
  ServerIcon,
} from 'lucide-react';
import { type KeyboardEvent, type ReactNode, useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import {
  Command,
  CommandCollection,
  CommandDialog,
  CommandDialogPopup,
  CommandDialogTrigger,
  CommandEmpty,
  CommandFooter,
  CommandGroup,
  CommandGroupLabel,
  CommandInput,
  CommandItem,
  CommandList,
  CommandPanel,
} from '@/registry/default/ui/command';
import { Frame, FrameFooter, FramePanel } from '@/registry/default/ui/frame';
import { Kbd, KbdGroup } from '@/registry/default/ui/kbd';

type Thing = { label: string; note: string };
type Group = { name: string; Icon: LucideIcon; items: Thing[] };

const lastOpened: Thing = { label: 'Rack A1', note: '8 units free' };

const groups: Group[] = [
  {
    name: 'Racks',
    Icon: ServerIcon,
    items: [lastOpened, { label: 'Rack A2', note: '12 units free' }],
  },
  {
    name: 'Equipment',
    Icon: PackageIcon,
    items: [
      { label: 'Rack, 42U', note: '€1,250' },
      { label: 'Rack server, 2U', note: '€5,800' },
      { label: 'Patch cable, 3 m', note: '€4' },
    ],
  },
];

const Hint = ({ children, className = '' }: { children: ReactNode; className?: string }) => (
  <p className={`flex items-center gap-2 ${className}`}>{children}</p>
);

const Hints = () => (
  <CommandFooter>
    <div className="flex items-center gap-5">
      <Hint className="max-sm:hidden">
        <KbdGroup>
          <Kbd>
            <ArrowUpIcon aria-hidden="true" />
            <span className="sr-only">Up</span>
          </Kbd>
          <Kbd>
            <ArrowDownIcon aria-hidden="true" />
            <span className="sr-only">Down</span>
          </Kbd>
        </KbdGroup>
        to move
      </Hint>
      <Hint>
        <Kbd>Enter</Kbd>
        to open
      </Hint>
    </div>
    <Hint>
      <Kbd>Esc</Kbd>
      to close
    </Hint>
  </CommandFooter>
);

const Palette = ({ onOpen }: { onOpen: (thing: Thing) => void }) => (
  <Command items={groups}>
    <CommandInput
      aria-label="Search racks and equipment"
      placeholder="Search racks and equipment…"
    />
    <CommandPanel>
      <CommandEmpty>Nothing with that name</CommandEmpty>
      <CommandList>
        {({ name, Icon, items }: Group) => (
          <CommandGroup items={items} key={name}>
            <CommandGroupLabel>{name}</CommandGroupLabel>
            <CommandCollection>
              {(thing: Thing) => (
                <CommandItem key={thing.label} onClick={() => onOpen(thing)} value={thing}>
                  <Icon aria-hidden="true" />
                  <span className="min-w-0 flex-1 truncate">{thing.label}</span>
                  <span className="text-muted-foreground">{thing.note}</span>
                </CommandItem>
              )}
            </CommandCollection>
          </CommandGroup>
        )}
      </CommandList>
    </CommandPanel>
    <Hints />
  </Command>
);

export function Kbd6() {
  const [open, setOpen] = useState(false);
  const [thing, setThing] = useState(lastOpened);
  const handleOpen = (picked: Thing) => {
    setThing(picked);
    setOpen(false);
  };
  const handleKeyDown = (event: KeyboardEvent) => {
    if (!(event.metaKey || event.ctrlKey) || event.key.toLowerCase() !== 'j') return;
    event.preventDefault();
    setOpen(!open);
  };

  return (
    <Frame
      className="@container w-full max-w-82 outline-none"
      onKeyDown={handleKeyDown}
      tabIndex={-1}
    >
      <FramePanel className="p-2">
        <CommandDialog onOpenChange={setOpen} open={open}>
          <CommandDialogTrigger
            aria-keyshortcuts="Meta+J Control+J"
            render={
              <Button
                className="w-full justify-start font-normal *:data-[slot=button-label]:flex-1 @max-xs:[&_kbd]:hidden"
                icon={<SearchIcon aria-hidden="true" />}
                variant="outline"
              />
            }
          >
            Find a rack or a part…
            <KbdGroup className="-me-1 ms-auto">
              <Kbd>⌘</Kbd>
              <Kbd>J</Kbd>
            </KbdGroup>
          </CommandDialogTrigger>
          <CommandDialogPopup>
            <Palette onOpen={handleOpen} />
          </CommandDialogPopup>
        </CommandDialog>
      </FramePanel>
      <FrameFooter className="px-4 py-2.5">
        <p aria-live="polite" className="text-muted-foreground text-sm">
          <span className="text-foreground">{thing.label}</span> is open, {thing.note}
        </p>
      </FrameFooter>
    </Frame>
  );
}
