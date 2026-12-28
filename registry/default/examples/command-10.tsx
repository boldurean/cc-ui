'use client';

import { CornerDownLeftIcon, ServerIcon } from 'lucide-react';
import { type KeyboardEvent, useState } from 'react';
import { type CopyState, useCopy } from '@/registry/default/hooks/use-copy';
import { Badge } from '@/registry/default/ui/badge';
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

const stateTones = { Running: 'success', Online: 'success', Off: 'secondary' } as const;

type Device = {
  serial: string;
  name: string;
  kind: string;
  rack: string;
  place: string;
  support: string;
  state: keyof typeof stateTones;
};
type Group = { name: string; items: Device[] };

const devices: Device[] = [
  {
    serial: 'SN-7731-0048',
    name: 'Rack server, 2U',
    kind: 'Servers',
    rack: 'Rack B2',
    place: 'Rack B2, units 14–15',
    support: 'Until 30 June 2027',
    state: 'Running',
  },
  {
    serial: 'SN-7731-0052',
    name: 'Rack server, 1U',
    kind: 'Servers',
    rack: 'Rack B2',
    place: 'Rack B2, unit 16',
    support: 'Until 30 June 2027',
    state: 'Running',
  },
  {
    serial: 'SN-7731-0107',
    name: 'GPU server, 4U',
    kind: 'Servers',
    rack: 'Rack C4',
    place: 'Rack C4, units 20–23',
    support: 'Until 31 March 2028',
    state: 'Off',
  },
  {
    serial: 'SN-6120-0019',
    name: 'Edge server, 1U',
    kind: 'Servers',
    rack: 'Rack A4',
    place: 'Rack A4, unit 9',
    support: 'Until 31 May 2027',
    state: 'Running',
  },
  {
    serial: 'SN-7731-0203',
    name: 'Core switch, 48 ports',
    kind: 'Switches',
    rack: 'Hall 1',
    place: 'Hall 1, unit 42',
    support: 'Until 31 January 2029',
    state: 'Online',
  },
  {
    serial: 'SN-6120-0034',
    name: 'Edge switch, 24 ports',
    kind: 'Switches',
    rack: 'Hall 2',
    place: 'Hall 2, unit 40',
    support: 'Until 31 January 2029',
    state: 'Online',
  },
];

const findDevices = (query: string) =>
  devices.filter(({ name, serial, rack }) =>
    `${name} ${serial} ${rack}`.toLowerCase().includes(query.toLowerCase())
  );

const toGroups = (found: Device[]): Group[] =>
  ['Servers', 'Switches']
    .map((name) => ({ name, items: found.filter(({ kind }) => kind === name) }))
    .filter(({ items }) => items.length > 0);

const allGroups = toGroups(devices);

const Match = ({ text, query }: { text: string; query: string }) => {
  const start = query === '' ? -1 : text.toLowerCase().indexOf(query.toLowerCase());
  if (start === -1) return text;
  const end = start + query.length;
  return (
    <>
      {text.slice(0, start)}
      <mark className="bg-transparent font-bold text-primary">{text.slice(start, end)}</mark>
      {text.slice(end)}
    </>
  );
};

type DeviceRowProps = { device: Device; query: string; onPick: (device: Device) => void };

const DeviceRow = ({ device, query, onPick }: DeviceRowProps) => (
  <CommandItem className="@max-[38rem]:h-13" onClick={() => onPick(device)} value={device}>
    <ServerIcon aria-hidden="true" />
    <span className="flex min-w-0 flex-1 items-center gap-x-3 @max-[38rem]:flex-col @max-[38rem]:items-start">
      <span className="max-w-full truncate @[38rem]:flex-1">{device.name}</span>
      <span className="w-24 shrink-0 whitespace-nowrap text-muted-foreground text-xs tabular-nums">
        <Match query={query} text={device.serial} />
      </span>
    </span>
    <span className="min-w-13 shrink-0 text-right @max-2xs:hidden">{device.rack}</span>
  </CommandItem>
);

const Facts = ({ serial, place, support }: Device) => (
  <dl className="flex flex-col gap-3.5 text-sm leading-5 @max-[38rem]:gap-1">
    {[
      { label: 'Serial', value: serial },
      { label: 'Place', value: place },
      { label: 'Support', value: support },
    ].map(({ label, value }) => (
      <div
        className="flex flex-col gap-0.5 @max-[38rem]:flex-row @max-[38rem]:items-baseline @max-[38rem]:justify-between @max-[38rem]:gap-3"
        key={label}
      >
        <dt className="text-muted-foreground text-xs leading-4">{label}</dt>
        <dd className="tabular-nums">{value}</dd>
      </div>
    ))}
  </dl>
);

const Preview = ({ device }: { device: Device | undefined }) => (
  <div
    aria-live="polite"
    className="flex w-62 shrink-0 flex-col gap-3.5 rounded-xl border bg-background not-dark:bg-clip-padding p-4 dark:bg-muted @max-[38rem]:min-h-34 @max-[38rem]:w-full @max-[38rem]:gap-2"
  >
    {device === undefined ? (
      <p className="text-muted-foreground text-sm">No device to show</p>
    ) : (
      <>
        <div className="flex items-center justify-between gap-2">
          <p className="min-w-0 font-semibold text-base leading-6 @max-2xs:text-sm">
            {device.name}
          </p>
          <Badge variant={stateTones[device.state]}>{device.state}</Badge>
        </div>
        <Facts {...device} />
      </>
    )}
  </div>
);

const copyWords = { copied: 'Copied', failed: 'Not copied', idle: 'Copy the serial' };

type HintsProps = { found: number; copyState: CopyState; onCopy: () => void };

const Hints = ({ found, copyState, onCopy }: HintsProps) => (
  <CommandFooter className="-mx-2 mt-1 -mb-2 rounded-b-[calc(var(--radius-3xl)-1px)] ps-5 pe-5 @max-sm:pe-3">
    <output className="tabular-nums">
      {found} {found === 1 ? 'device' : 'devices'} found
    </output>
    <div className="flex items-center gap-2">
      <Button
        aria-keyshortcuts="Meta+C Control+C"
        className="font-normal text-muted-foreground"
        disabled={found === 0}
        onClick={onCopy}
        size="xs"
        variant="ghost"
      >
        <Kbd className="@max-sm:hidden">⌘C</Kbd>
        <span aria-live="polite" className="min-w-[6.5em] text-start">
          {copyWords[copyState]}
        </span>
      </Button>
      <p className="flex items-center gap-1.5 @max-sm:hidden">
        <Kbd>
          <CornerDownLeftIcon aria-hidden="true" />
          <span className="sr-only">Enter</span>
        </Kbd>
        Open
      </p>
    </div>
  </CommandFooter>
);

const DeviceList = ({ query, onPick }: Omit<DeviceRowProps, 'device'>) => (
  <CommandPanel className="h-60.5 min-w-0 flex-1 @max-[38rem]:h-72.5 @max-[38rem]:flex-none">
    <CommandEmpty>No device with that number</CommandEmpty>
    <CommandList>
      {({ name, items }: Group) => (
        <CommandGroup items={items} key={name}>
          <CommandGroupLabel>{name}</CommandGroupLabel>
          <CommandCollection>
            {(device: Device) => (
              <DeviceRow device={device} key={device.serial} onPick={onPick} query={query} />
            )}
          </CommandCollection>
        </CommandGroup>
      )}
    </CommandList>
  </CommandPanel>
);

export function Command10() {
  const [text, setText] = useState('7731');
  const [shown, setShown] = useState(devices.at(0));
  const { copied, copy, state } = useCopy();
  const query = text.trim();
  const found = findDevices(query);

  const copySerial = () => shown && void copy(shown.serial);
  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    const { selectionStart, selectionEnd } = event.currentTarget;
    const isCopy = (event.metaKey || event.ctrlKey) && event.key === 'c';
    if (!isCopy || selectionStart !== selectionEnd) return;
    event.preventDefault();
    copySerial();
  };

  return (
    <div className="@container relative flex w-full max-w-2xl flex-col gap-1 rounded-3xl border bg-card not-dark:bg-clip-padding p-2 text-card-foreground shadow-lg/5">
      <Command
        filteredItems={toGroups(found)}
        items={allGroups}
        onItemHighlighted={(item) => setShown(devices.find((device) => device === item))}
        onValueChange={setText}
        value={text}
      >
        <CommandInput
          aria-label="Find a device"
          autoFocus={false}
          onKeyDown={handleKeyDown}
          placeholder="Name or serial number"
        />
        <div className="flex gap-2 pt-1 @max-[38rem]:flex-col">
          <DeviceList onPick={setShown} query={query} />
          <Preview device={shown} />
        </div>
      </Command>
      <Hints
        copyState={state === 'copied' && copied !== shown?.serial ? 'idle' : state}
        found={found.length}
        onCopy={copySerial}
      />
    </div>
  );
}
