'use client';

import { ServerIcon, XIcon } from 'lucide-react';
import { type Ref, useId, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { Button } from '@/registry/default/ui/button';
import {
  Meter,
  MeterIndicator,
  MeterLabel,
  MeterTrack,
  MeterValue,
} from '@/registry/default/ui/meter';
import {
  SidebarContent,
  SidebarFooter,
  SidebarGroupLabel,
  SidebarHeader,
} from '@/registry/default/ui/sidebar';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/registry/default/ui/table';

const deviceKinds = [
  { kind: 'large', name: 'Rack server, 2U', units: 2 },
  { kind: 'gpu', name: 'GPU server, 4U', units: 4 },
  { kind: 'small', name: 'Rack server, 1U', units: 1 },
  { kind: 'switch', name: 'Core switch', units: 1 },
  { kind: 'firewall', name: 'Firewall', units: 1 },
] as const;

type Counts = Record<(typeof deviceKinds)[number]['kind'], number>;
type Rack = { id: string; room: string; power: string; air: string; check: string; has: Counts };

const toCounts = (large: number, gpu: number): Counts => ({
  large,
  gpu,
  small: 2,
  switch: 1,
  firewall: 1,
});

const racks: Rack[] = [
  { id: 'A1', room: 'Hall 1', power: '5.1', air: '24', check: 'Mon 4 Jan', has: toCounts(14, 1) },
  { id: 'A2', room: 'Hall 1', power: '3.8', air: '23', check: 'Tue 5 Jan', has: toCounts(11, 1) },
  { id: 'A3', room: 'Hall 1', power: '2.9', air: '22', check: 'Wed 6 Jan', has: toCounts(7, 1) },
  { id: 'A4', room: 'Hall 1', power: '5.4', air: '25', check: 'Thu 7 Jan', has: toCounts(15, 1) },
  { id: 'C1', room: 'Hall 2', power: '4.2', air: '23', check: 'Mon 11 Jan', has: toCounts(13, 1) },
  { id: 'C2', room: 'Hall 2', power: '5.2', air: '24', check: 'Tue 12 Jan', has: toCounts(12, 3) },
  { id: 'C3', room: 'Hall 2', power: '2.1', air: '22', check: 'Wed 13 Jan', has: toCounts(5, 1) },
  { id: 'C4', room: 'Hall 2', power: '4.4', air: '23', check: 'Thu 14 Jan', has: toCounts(8, 1) },
];

const rackUnits = 42;
const powerLimit = 6;

const toUsed = ({ has }: Rack) =>
  deviceKinds.reduce((sum, { kind, units }) => sum + has[kind] * units, 0);

const usedInAll = racks.reduce((sum, rack) => sum + toUsed(rack), 0);

type RackRowProps = { rack: Rack; buttonId: string; isOpen: boolean; onOpen: () => void };

// The button in the first cell covers the whole row.
const RackRow = ({ rack, buttonId, isOpen, onOpen }: RackRowProps) => (
  <TableRow className="*:h-11" data-state={isOpen ? 'selected' : undefined}>
    <TableCell className="ps-4">
      <button
        aria-current={isOpen ? 'true' : undefined}
        aria-label={`${rack.id}, show the details`}
        className="cursor-pointer font-medium outline-none after:absolute after:inset-0 focus-visible:after:ring-2 focus-visible:after:ring-ring focus-visible:after:ring-inset"
        id={buttonId}
        onClick={onOpen}
        type="button"
      >
        {rack.id}
      </button>
    </TableCell>
    <TableCell className="text-muted-foreground @max-sm:hidden">{rack.room}</TableCell>
    <TableCell className="text-right">
      {toUsed(rack)} of {rackUnits}
    </TableCell>
    <TableCell className="pe-4 text-right">{rack.power}</TableCell>
  </TableRow>
);

type RacksProps = {
  openId?: string;
  toButtonId: (id: string) => string;
  onOpen: (id: string) => void;
};

const Racks = ({ openId, toButtonId, onOpen }: RacksProps) => (
  <div className="h-full overflow-hidden rounded-xl border bg-background">
    <div className="flex h-13 items-center justify-between gap-2 border-b px-4">
      <p className="font-semibold text-base text-foreground">Racks, Dublin</p>
      <p className="whitespace-nowrap text-muted-foreground text-sm tabular-nums">
        {usedInAll} of {racks.length * rackUnits}U<span className="@max-sm:hidden"> used</span>
      </p>
    </div>
    <Table aria-label="Racks, Dublin">
      <TableHeader>
        <TableRow className="*:h-9 *:text-xs">
          <TableHead className="ps-4 @sm:w-21">Rack</TableHead>
          <TableHead className="@max-sm:hidden">Room</TableHead>
          <TableHead className="text-right">Space (U)</TableHead>
          <TableHead className="pe-4 text-right">Power (kW)</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {racks.map((rack) => (
          <RackRow
            buttonId={toButtonId(rack.id)}
            isOpen={rack.id === openId}
            key={rack.id}
            onOpen={() => onOpen(rack.id)}
            rack={rack}
          />
        ))}
      </TableBody>
    </Table>
  </div>
);

const Space = ({ used }: { used: number }) => (
  <Meter value={(used / rackUnits) * 100}>
    <div className="flex justify-between gap-2">
      <MeterLabel className="font-normal">
        {used} of {rackUnits}U used
      </MeterLabel>
      <MeterValue className="text-muted-foreground" />
    </div>
    <MeterTrack className="h-1.5 rounded-full">
      <MeterIndicator />
    </MeterTrack>
  </Meter>
);

const Fact = ({ name, children }: { name: string; children: string }) => (
  <div className="flex justify-between gap-2">
    <dt className="text-muted-foreground">{name}</dt>
    <dd className="tabular-nums">{children}</dd>
  </div>
);

const Devices = ({ has }: { has: Counts }) => (
  <ul aria-label="In this rack" className="text-sm">
    {deviceKinds.map(({ kind, name, units }) => (
      <li className="flex h-8 items-center gap-2" key={kind}>
        <ServerIcon aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />
        <span>{name}</span>
        {has[kind] > 1 && <span className="text-muted-foreground">× {has[kind]}</span>}
        <span className="ms-auto text-muted-foreground tabular-nums">{has[kind] * units}U</span>
      </li>
    ))}
  </ul>
);

type DetailsProps = { rack: Rack; closer: Ref<HTMLButtonElement>; onClose: () => void };

const Details = ({ rack, closer, onClose }: DetailsProps) => (
  <div className="flex h-full w-64 flex-col ps-2 pe-4 pt-2 text-foreground @max-xl:w-full @max-xl:ps-4">
    <SidebarHeader className="h-13 flex-row items-center justify-between p-0">
      <p aria-live="polite" className="font-semibold text-base">
        Rack {rack.id}
      </p>
      <Button
        aria-label="Close the details"
        className="-me-1.5"
        onClick={onClose}
        ref={closer}
        size="icon-sm"
        variant="ghost"
      >
        <XIcon aria-hidden="true" />
      </Button>
    </SidebarHeader>
    <SidebarContent className="gap-3.5">
      <Space used={toUsed(rack)} />
      <dl className="flex flex-col gap-2 text-sm">
        <Fact name="Power">{`${rack.power} of ${powerLimit} kW`}</Fact>
        <Fact name="Air">{`${rack.air} °C`}</Fact>
        <Fact name="Next check">{rack.check}</Fact>
      </dl>
      <div>
        <SidebarGroupLabel className="px-0">In this rack</SidebarGroupLabel>
        <Devices has={rack.has} />
      </div>
    </SidebarContent>
    <SidebarFooter className="px-0 pb-5">
      <Button variant="outline">Plan a visit</Button>
    </SidebarFooter>
  </div>
);

export function Sidebar16() {
  const idBase = useId();
  const [rackId, setRackId] = useState('C4');
  const [open, setOpen] = useState(true);
  const closer = useRef<HTMLButtonElement>(null);
  const rack = racks.find(({ id }) => id === rackId);
  const toButtonId = (id: string) => `${idBase}-${id}`;
  const toButton = (id: string) => document.getElementById(toButtonId(id));

  // In a narrow place the details cover the table, and the focus goes with them.
  const show = (id: string) => {
    flushSync(() => {
      setRackId(id);
      setOpen(true);
    });
    if (toButton(id)?.offsetParent === null) closer.current?.focus();
  };
  const close = () => {
    flushSync(() => setOpen(false));
    toButton(rackId)?.focus();
  };

  return (
    <div className="@container w-full max-w-2xl">
      <div className="flex h-117 overflow-hidden rounded-2xl border bg-sidebar">
        <div className={`min-w-0 flex-1 p-2 ${open ? '@max-xl:hidden' : ''}`}>
          <Racks onOpen={show} openId={open ? rackId : undefined} toButtonId={toButtonId} />
        </div>
        <aside
          aria-label="Details of the rack"
          className={`shrink-0 overflow-hidden transition-[width] duration-500 ease-(--ease-out-circ) @max-xl:transition-none motion-reduce:transition-none ${open ? 'w-64 @max-xl:w-full' : 'w-0'}`}
          inert={!open}
        >
          {rack && <Details closer={closer} onClose={close} rack={rack} />}
        </aside>
      </div>
    </div>
  );
}
