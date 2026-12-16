'use client';

import { useState } from 'react';
import { Badge } from '@/registry/default/ui/badge';
import { Button } from '@/registry/default/ui/button';
import { Checkbox } from '@/registry/default/ui/checkbox';
import { CheckboxGroup } from '@/registry/default/ui/checkbox-group';
import {
  Frame,
  FrameFooter,
  FrameHeader,
  FramePanel,
  FrameTitle,
} from '@/registry/default/ui/frame';
import { Label } from '@/registry/default/ui/label';

// The chart shows four months of 25% each. Today, 15 December, sits at 36.67%.
const months = [
  { name: 'Nov', line: 'left-0', label: 'left-[2%]' },
  { name: 'Dec', line: 'left-1/4', label: 'left-[27%]' },
  { name: 'Jan', line: 'left-2/4', label: 'left-[52%]' },
  { name: 'Feb', line: 'left-3/4', label: 'left-[77%]' },
];

const devices = [
  {
    id: 'FW-100',
    name: 'Firewall',
    place: 'Hall 2',
    price: 420,
    state: 'Ended 12 Dec',
    tone: 'error',
    past: 'w-[34.67%] rounded-e-full',
    left: 'w-0',
    goesOn: false,
  },
  {
    id: 'SR-220',
    name: 'Rack server, 2U',
    place: 'Hall 1',
    price: 345,
    state: '12 days left',
    tone: 'warning',
    past: 'w-[36.67%]',
    left: 'w-[10%] rounded-e-full',
    goesOn: false,
  },
  {
    id: 'SR-440',
    name: 'GPU server, 4U',
    place: 'Hall 1',
    price: 980,
    state: '2 months left',
    tone: 'secondary',
    past: 'w-[36.67%]',
    left: 'w-[51.67%] rounded-e-full',
    goesOn: false,
  },
  {
    id: 'SW-480',
    name: 'Core switch',
    place: 'Hall 1',
    price: 560,
    state: '2 years left',
    tone: 'success',
    past: 'w-[36.67%]',
    left: 'w-[54%]',
    goesOn: true,
  },
] as const;

type Device = (typeof devices)[number];

// One label per number of devices that are picked, from none to all four.
const actions = ['Renew', 'Renew 1 device', 'Renew both', 'Renew 3 devices', 'Renew all 4'];

const chartSize = 'relative w-75 min-w-0 shrink @max-xl:hidden';

const MonthNames = () => (
  <div
    aria-hidden="true"
    className="flex h-11 items-center gap-4 px-4 text-muted-foreground text-xs @max-xl:hidden"
  >
    <span className="w-42 shrink-0">Device</span>
    <span className={`${chartSize} h-4`}>
      {months.map(({ name, label }) => (
        <span className={`absolute ${label}`} key={name}>
          {name}
        </span>
      ))}
      <span className="absolute left-[36.67%] font-semibold text-primary">Today</span>
    </span>
    <span className="w-24 shrink-0" />
  </div>
);

const TimeLeft = ({ past, left, goesOn }: Device) => (
  <span aria-hidden="true" className={`${chartSize} self-stretch`}>
    {months.map(({ name, line }) => (
      <span className={`absolute inset-y-0 border-s ${line}`} key={name} />
    ))}
    <span className="absolute inset-x-0 top-1/2 flex h-2 -translate-y-1/2">
      <span className={`bg-foreground/16 ${past}`} />
      <span className={`bg-primary ${left}`} />
      {goesOn && (
        <>
          <span className="ms-1.25 w-2 bg-primary" />
          <span className="ms-1.25 w-1 bg-primary" />
        </>
      )}
    </span>
    <span className="absolute inset-y-0 left-[36.67%] border-primary border-s-[1.5px] border-dashed" />
  </span>
);

const DeviceRow = ({ device }: { device: Device }) => (
  <Label className="flex min-h-14 gap-4 border-t px-4 font-normal transition-colors first:border-t-0 has-data-checked:bg-primary/4 dark:has-data-checked:bg-primary/16 @max-2xs:flex-col @max-2xs:items-start @max-2xs:gap-1.5 @max-2xs:py-3">
    <span className="flex w-42 shrink-0 items-center gap-3 @max-xl:w-auto @max-xl:min-w-0 @max-xl:flex-1">
      <Checkbox value={device.id} />
      <span>
        <span className="block font-medium text-sm leading-5">{device.name}</span>
        <span className="block text-muted-foreground text-xs leading-4">
          {device.id}, {device.place}
        </span>
      </span>
    </span>
    <TimeLeft {...device} />
    <span className="ms-auto w-24 shrink-0 text-end @max-2xs:ms-7.5 @max-xl:w-auto">
      <Badge className="tabular-nums" variant={device.tone}>
        {device.state}
      </Badge>
    </span>
  </Label>
);

export function Badge25() {
  const [picked, setPicked] = useState<string[]>(['FW-100', 'SR-220']);
  const cost = devices
    .filter(({ id }) => picked.includes(id))
    .reduce((sum, { price }) => sum + price, 0);

  return (
    <Frame className="@container w-full max-w-2xl">
      <FrameHeader className="h-12 flex-row items-center gap-2 px-4 py-0">
        <FrameTitle id="warranty">Warranty</FrameTitle>
        <p className="text-muted-foreground text-sm">Dublin, 4 devices</p>
      </FrameHeader>
      <FramePanel className="overflow-hidden p-0">
        <MonthNames />
        <CheckboxGroup
          aria-labelledby="warranty"
          className="items-stretch gap-0 @xl:border-t"
          onValueChange={setPicked}
          value={picked}
        >
          {devices.map((device) => (
            <DeviceRow device={device} key={device.id} />
          ))}
        </CheckboxGroup>
      </FramePanel>
      <FrameFooter className="flex items-center justify-between gap-4 ps-4 pe-1 pt-2 pb-1">
        <p aria-live="polite" className="text-muted-foreground text-sm tabular-nums">
          {picked.length === 0
            ? 'Pick what to renew'
            : `${picked.length} picked, €${cost.toLocaleString('en')}`}
          {picked.length > 0 && <span className="@max-sm:hidden"> for one more year</span>}
        </p>
        <Button disabled={picked.length === 0}>{actions.at(picked.length)}</Button>
      </FrameFooter>
    </Frame>
  );
}
