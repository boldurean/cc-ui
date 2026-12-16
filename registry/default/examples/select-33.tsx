'use client';

import { useState } from 'react';
import { Avatar, AvatarFallback } from '@/registry/default/ui/avatar';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';
import {
  Select,
  SelectItem,
  SelectPopup,
  SelectTrigger,
  SelectValue,
} from '@/registry/default/ui/select';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/registry/default/ui/table';

const devices = [
  {
    tag: 'LT-1904',
    kind: 'Laptop, 14 inch',
    person: 'Tim Collins',
    initials: 'TC',
    color: 'bg-jade-500/12 text-jade-700 dark:bg-jade-400/16 dark:text-jade-300',
    back: '11 Dec',
  },
  {
    tag: 'LT-1908',
    kind: 'Laptop, 14 inch',
    person: 'Anton Klymko',
    initials: 'AK',
    color: 'bg-citron-400/12 text-citron-700 dark:bg-citron-300/16 dark:text-citron-300',
    back: '14 Dec',
  },
  {
    tag: 'DK-0231',
    kind: 'Docking station',
    person: 'Fergal Coffey',
    initials: 'FC',
    color: 'bg-ember-400/12 text-ember-700 dark:bg-ember-300/16 dark:text-ember-300',
    back: '15 Dec',
  },
  {
    tag: 'LT-1911',
    kind: 'Laptop, 14 inch',
    person: 'Michael Lever',
    initials: 'ML',
    color: 'bg-iris-500/12 text-iris-700 dark:bg-iris-400/16 dark:text-iris-300',
    back: '18 Dec',
  },
  {
    tag: 'LT-1915',
    kind: 'Laptop, 14 inch',
    person: 'Anthony Quane',
    initials: 'AQ',
    color: 'bg-azure-500/12 text-azure-700 dark:bg-azure-400/16 dark:text-azure-300',
    back: '22 Dec',
  },
];

const states = [
  { value: 'due', label: 'Due back', dot: 'bg-muted-foreground/64' },
  { value: 'here', label: 'Here', dot: 'bg-info' },
  { value: 'wiped', label: 'Wiped', dot: 'bg-success' },
];

type Device = (typeof devices)[number];

const Dot = ({ className = '' }) => (
  <span aria-hidden="true" className={`size-2 shrink-0 rounded-full ${className}`} />
);

type StateProps = { tag: string; state: string; onChange: (state: string) => void };

const StateSelect = ({ tag, state, onChange }: StateProps) => (
  <Select items={states} onValueChange={(next) => onChange(next ?? state)} value={state}>
    <SelectTrigger aria-label={`State of ${tag}`} className="w-34 min-w-0 @max-xs:w-30" size="sm">
      <Dot className={states.find(({ value }) => value === state)?.dot} />
      <SelectValue />
    </SelectTrigger>
    <SelectPopup alignItemWithTrigger={false}>
      {states.map(({ value, label, dot }) => (
        <SelectItem key={value} value={value}>
          <span className="flex items-center gap-2">
            <Dot className={dot} />
            {label}
          </span>
        </SelectItem>
      ))}
    </SelectPopup>
  </Select>
);

type RowProps = { device: Device; state: string; onChange: (state: string) => void };

// A wiped device is done, so its words step back.
const DeviceRow = ({ device, state, onChange }: RowProps) => (
  <TableRow className={state === 'wiped' ? 'text-muted-foreground' : undefined}>
    <TableCell className="whitespace-normal">
      <p className="whitespace-nowrap font-medium leading-5">{device.tag}</p>
      <p className="text-muted-foreground text-xs leading-4 @xl:hidden">{device.kind}</p>
    </TableCell>
    <TableCell className="@max-xl:hidden">{device.kind}</TableCell>
    <TableCell className="@max-lg:hidden">
      <div className="flex items-center gap-2">
        <Avatar aria-hidden="true" className="[--avatar-size:--spacing(6)]">
          <AvatarFallback className={`text-[.625rem] ${device.color}`}>
            {device.initials}
          </AvatarFallback>
        </Avatar>
        {device.person}
      </div>
    </TableCell>
    <TableCell className="w-px @max-sm:pe-4">
      <StateSelect onChange={onChange} state={state} tag={device.tag} />
    </TableCell>
    <TableCell className="text-right text-muted-foreground @max-sm:hidden">{device.back}</TableCell>
  </TableRow>
);

export function Select33() {
  const [stateOf, setStateOf] = useState<Partial<Record<string, string>>>({
    'LT-1904': 'wiped',
    'LT-1908': 'here',
    'DK-0231': 'here',
  });
  const wiped = devices.filter(({ tag }) => stateOf[tag] === 'wiped').length;

  return (
    <Frame className="@container w-full max-w-2xl">
      <FrameHeader className="h-12 flex-row items-center justify-between gap-2 px-4 py-0">
        <FrameTitle>Devices coming back</FrameTitle>
        <p aria-live="polite" className="text-muted-foreground text-sm tabular-nums">
          {wiped}
          <span className="@max-xs:hidden"> of {devices.length}</span> wiped
        </p>
      </FrameHeader>
      <FramePanel className="overflow-hidden p-0">
        <Table aria-label="Devices coming back">
          <TableHeader>
            <TableRow>
              <TableHead>Tag</TableHead>
              <TableHead className="@max-xl:hidden">Device</TableHead>
              <TableHead className="@max-lg:hidden">From</TableHead>
              <TableHead>State</TableHead>
              <TableHead className="text-right @max-sm:hidden">Back</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {devices.map((device) => (
              <DeviceRow
                device={device}
                key={device.tag}
                onChange={(state) => setStateOf({ ...stateOf, [device.tag]: state })}
                state={stateOf[device.tag] ?? 'due'}
              />
            ))}
          </TableBody>
        </Table>
      </FramePanel>
    </Frame>
  );
}
