'use client';

import {
  AppWindowIcon,
  ArrowDownIcon,
  ArrowUpIcon,
  CalculatorIcon,
  CalendarIcon,
  ClipboardIcon,
  CornerDownLeftIcon,
  DownloadIcon,
  type LucideIcon,
  MailIcon,
  NotebookPenIcon,
  PlusIcon,
  SettingsIcon,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  AutocompleteStatus,
  useAutocompleteFilteredItems,
} from '@/registry/default/ui/autocomplete';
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
  CommandShortcut,
} from '@/registry/default/ui/command';
import { Kbd, KbdGroup } from '@/registry/default/ui/kbd';

interface Item {
  value: string;
  label: string;
  icon: LucideIcon;
  shortcut?: string;
}

interface Group {
  value: string;
  items: Item[];
}

const suggestions: Item[] = [
  { icon: CalendarIcon, label: 'Calendar', value: 'calendar' },
  { icon: CalculatorIcon, label: 'Calculator', value: 'calculator' },
  { icon: NotebookPenIcon, label: 'Notes', value: 'notes' },
  { icon: MailIcon, label: 'Mail', value: 'mail' },
];

const commands: Item[] = [
  { icon: ClipboardIcon, label: 'Clipboard history', shortcut: '⌥C', value: 'clipboard-history' },
  { icon: DownloadIcon, label: 'Import extension', shortcut: '⌥I', value: 'import-extension' },
  { icon: PlusIcon, label: 'Create snippet', shortcut: '⌥N', value: 'create-snippet' },
  { icon: SettingsIcon, label: 'System settings', shortcut: '⌥,', value: 'system-settings' },
  { icon: AppWindowIcon, label: 'Window management', shortcut: '⌥W', value: 'window-management' },
];

const groupedItems: Group[] = [
  { items: suggestions, value: 'Suggestions' },
  { items: commands, value: 'Commands' },
];

// Says how many items match, for people who can't see the list. CommandEmpty speaks for none.
const ResultCount = () => {
  const count = useAutocompleteFilteredItems<Group>().flatMap(({ items }) => items).length;

  return (
    <AutocompleteStatus className="sr-only">
      {count > 0 && `${count} ${count === 1 ? 'result' : 'results'}`}
    </AutocompleteStatus>
  );
};

export function Command1() {
  const [open, setOpen] = useState(false);

  function handleItemClick(_item: Item) {
    setOpen(false);
  }

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === 'j' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((open) => !open);
      }
    };

    document.addEventListener('keydown', down);
    return () => document.removeEventListener('keydown', down);
  }, []);

  return (
    <CommandDialog onOpenChange={setOpen} open={open}>
      <CommandDialogTrigger
        render={<Button className="max-[22.5rem]:[&_kbd]:hidden" variant="outline" />}
      >
        Open command palette…
        <KbdGroup>
          <Kbd>⌘</Kbd>
          <Kbd>J</Kbd>
        </KbdGroup>
      </CommandDialogTrigger>
      <CommandDialogPopup>
        <Command items={groupedItems}>
          <CommandInput
            aria-label="Search apps and commands"
            placeholder="Search for apps and commands…"
          />
          <ResultCount />
          <CommandPanel>
            <CommandEmpty>No results found.</CommandEmpty>
            <CommandList>
              {(group: Group) => (
                <CommandGroup items={group.items} key={group.value}>
                  <CommandGroupLabel>{group.value}</CommandGroupLabel>
                  <CommandCollection>
                    {(item: Item) => (
                      <CommandItem
                        key={item.value}
                        onClick={() => handleItemClick(item)}
                        value={item.value}
                      >
                        <item.icon />
                        <span className="flex-1">{item.label}</span>
                        {item.shortcut && <CommandShortcut>{item.shortcut}</CommandShortcut>}
                      </CommandItem>
                    )}
                  </CommandCollection>
                </CommandGroup>
              )}
            </CommandList>
          </CommandPanel>
          <CommandFooter>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <KbdGroup>
                  <Kbd>
                    <ArrowUpIcon />
                  </Kbd>
                  <Kbd>
                    <ArrowDownIcon />
                  </Kbd>
                </KbdGroup>
                <span>Navigate</span>
              </div>
              <div className="flex items-center gap-2">
                <Kbd>
                  <CornerDownLeftIcon />
                </Kbd>
                <span>Open</span>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Kbd>Esc</Kbd>
              <span>Close</span>
            </div>
          </CommandFooter>
        </Command>
      </CommandDialogPopup>
    </CommandDialog>
  );
}
