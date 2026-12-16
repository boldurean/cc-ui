'use client';

import { ClockIcon, LaptopIcon, NetworkIcon, SearchIcon, ServerIcon } from 'lucide-react';
import { useState } from 'react';
import {
  Combobox,
  ComboboxCollection,
  ComboboxEmpty,
  ComboboxGroup,
  ComboboxGroupLabel,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxPopup,
} from '@/registry/default/ui/combobox';

const icons = { Laptop: LaptopIcon, Server: ServerIcon, Switch: NetworkIcon };

type Device = { tag: string; kind: keyof typeof icons; site: string };
type Seen = { device: Device; when: string };
type Group = { value: string; items: Device[] };

const devices: Device[] = [
  { tag: 'LT-1903', kind: 'Laptop', site: 'Dublin' },
  { tag: 'LT-1904', kind: 'Laptop', site: 'Dublin' },
  { tag: 'LT-1906', kind: 'Laptop', site: 'Cork' },
  { tag: 'LT-1908', kind: 'Laptop', site: 'Bristol' },
  { tag: 'SRV-0411', kind: 'Server', site: 'Dublin' },
  { tag: 'SRV-0412', kind: 'Server', site: 'Dublin' },
  { tag: 'SRV-0418', kind: 'Server', site: 'Cork' },
  { tag: 'SRV-0420', kind: 'Server', site: 'Leeds' },
  { tag: 'SW-0077', kind: 'Switch', site: 'Dublin' },
  { tag: 'SW-0081', kind: 'Switch', site: 'Cork' },
  { tag: 'SW-0085', kind: 'Switch', site: 'Bristol' },
];

const lastSeen = [
  ['SRV-0412', '10 min ago'],
  ['SW-0077', '1 hour ago'],
  ['LT-1903', 'Yesterday'],
] as const;

const firstSeen: Seen[] = lastSeen.flatMap(([tag, when]) =>
  devices.filter((device) => device.tag === tag).map((device) => ({ device, when }))
);

const groupFor = (query: string, seen: Seen[]): Group =>
  query === ''
    ? { value: 'Recent', items: seen.map(({ device }) => device) }
    : {
        value: 'Devices',
        items: devices.filter(({ tag, kind }) => `${tag} ${kind}`.toLowerCase().includes(query)),
      };

// Nothing stays picked in a search, so the icon takes the place of the tick.
const DeviceItem = ({ device, when }: { device: Device; when?: string }) => {
  const Icon = when === undefined ? icons[device.kind] : ClockIcon;

  return (
    <ComboboxItem className="grid-cols-[0_minmax(0,1fr)] gap-0 pe-2" value={device}>
      <span className="flex items-center gap-2">
        <Icon aria-hidden="true" className="opacity-80" />
        <span className="flex-1">{device.tag}</span>
        <span className="text-muted-foreground text-xs">{when ?? device.site}</span>
      </span>
    </ComboboxItem>
  );
};

export function Combobox28() {
  const [text, setText] = useState('');
  const [seen, setSeen] = useState(firstSeen);
  const [opened, setOpened] = useState<Device | null>(null);
  const query = text.trim().toLowerCase();

  const open = (device: Device | null) => {
    if (device === null) return;
    const others = seen.filter((item) => item.device !== device);
    setSeen([{ device, when: 'Just now' }, ...others].slice(0, 3));
    setOpened(device);
  };

  return (
    <div className="flex w-full max-w-82 flex-col gap-2">
      <Combobox
        autoHighlight
        filter={null}
        inputValue={text}
        itemToStringLabel={({ tag }: Device) => tag}
        items={[groupFor(query, seen)]}
        onInputValueChange={(next, { reason }) => setText(reason === 'item-press' ? '' : next)}
        onValueChange={open}
        value={null}
      >
        <ComboboxInput
          aria-label="Find a device"
          placeholder="e.g. SRV-0412"
          showTrigger={false}
          startAddon={<SearchIcon />}
        />
        <ComboboxPopup>
          <ComboboxEmpty>No devices match</ComboboxEmpty>
          <ComboboxList>
            {({ value, items }: Group) => (
              <ComboboxGroup items={items} key={value}>
                <ComboboxGroupLabel>{value}</ComboboxGroupLabel>
                <ComboboxCollection>
                  {(device: Device) => (
                    <DeviceItem
                      device={device}
                      key={device.tag}
                      when={
                        query === '' ? seen.find((item) => item.device === device)?.when : undefined
                      }
                    />
                  )}
                </ComboboxCollection>
              </ComboboxGroup>
            )}
          </ComboboxList>
        </ComboboxPopup>
      </Combobox>
      <p aria-live="polite" className="text-muted-foreground text-xs leading-4">
        {opened === null
          ? 'By tag or by kind, such as switch'
          : `${opened.tag} is open, a ${opened.kind.toLowerCase()} in ${opened.site}`}
      </p>
    </div>
  );
}
