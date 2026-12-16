'use client';

import { CornerDownLeftIcon } from 'lucide-react';
import { useState } from 'react';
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
import { Switch } from '@/registry/default/ui/switch';

type Group = { name: string; items: string[] };

const lateDeliveries = 'Notify me about late deliveries';

const groups: Group[] = [
  { name: 'Look', items: ['Dark colors', 'Compact lists'] },
  { name: 'Messages', items: [lateDeliveries, 'Send me the stock list on Mondays'] },
];

type SettingRowProps = { name: string; isOn: boolean; onChange: () => void };

// The row is the control. Its switch only shows the state, so it takes no press and no focus.
const SettingRow = ({ name, isOn, onChange }: SettingRowProps) => (
  <CommandItem
    className="@max-sm:h-auto @max-sm:min-h-11 @max-sm:py-2 @max-sm:leading-5"
    onClick={onChange}
    value={name}
  >
    <span className="min-w-0 flex-1">{name}</span>
    <span className="sr-only">{isOn ? 'On' : 'Off'}</span>
    <span aria-hidden="true" className="flex shrink-0" inert>
      <Switch checked={isOn} readOnly />
    </span>
  </CommandItem>
);

const Hints = ({ onClear }: { onClear: () => void }) => (
  <CommandFooter className="-mx-2 mt-1 -mb-2 rounded-b-[calc(var(--radius-3xl)-1px)] ps-5 pe-3">
    <p>Saved at once</p>
    <div className="flex items-center gap-2">
      <p className="flex items-center gap-1.5 @max-sm:hidden">
        <Kbd>
          <CornerDownLeftIcon aria-hidden="true" />
          <span className="sr-only">Enter</span>
        </Kbd>
        Turn on or off
      </p>
      <Button
        className="font-normal text-muted-foreground"
        onClick={onClear}
        size="xs"
        variant="ghost"
      >
        <Kbd className="@max-sm:hidden">esc</Kbd>
        Clear the search
      </Button>
    </div>
  </CommandFooter>
);

export function Command13() {
  const [text, setText] = useState('');
  const [on, setOn] = useState([lateDeliveries]);
  const [changed, setChanged] = useState('');
  const clear = () => setText('');
  const change = (name: string) => {
    setOn(on.includes(name) ? on.filter((other) => other !== name) : [...on, name]);
    setChanged(name);
  };

  return (
    <div className="@container relative flex w-full max-w-md flex-col gap-1 rounded-3xl border bg-card not-dark:bg-clip-padding p-2 text-card-foreground shadow-lg/5">
      <Command items={groups} onValueChange={setText} value={text}>
        <CommandInput
          aria-label="Find a setting"
          autoFocus={false}
          onKeyDown={({ key }) => key === 'Escape' && clear()}
          placeholder="Find a setting"
        />
        <CommandPanel className="min-h-64.5 sm:min-h-60.5 @max-xs:min-h-70.5">
          <CommandEmpty>No setting with that name</CommandEmpty>
          <CommandList>
            {({ name, items }: Group) => (
              <CommandGroup items={items} key={name}>
                <CommandGroupLabel>{name}</CommandGroupLabel>
                <CommandCollection>
                  {(setting: string) => (
                    <SettingRow
                      isOn={on.includes(setting)}
                      key={setting}
                      name={setting}
                      onChange={() => change(setting)}
                    />
                  )}
                </CommandCollection>
              </CommandGroup>
            )}
          </CommandList>
        </CommandPanel>
      </Command>
      <Hints onClear={clear} />
      <output className="sr-only">
        {changed !== '' && `${changed}: ${on.includes(changed) ? 'on' : 'off'}`}
      </output>
    </div>
  );
}
