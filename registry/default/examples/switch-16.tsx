'use client';

import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Field, FieldLabel } from '@/registry/default/ui/field';
import {
  Frame,
  FrameFooter,
  FrameHeader,
  FramePanel,
  FrameTitle,
} from '@/registry/default/ui/frame';
import { Switch } from '@/registry/default/ui/switch';

const lit = 'bg-background dark:bg-[color-mix(in_srgb,var(--background),var(--foreground)_12%)]';
const dark = 'bg-[color-mix(in_srgb,var(--background),var(--foreground)_12%)] dark:bg-background';

const rooms = [
  {
    id: 'warehouse',
    name: 'Warehouse',
    where: 'the warehouse',
    place: 'row-span-2 @max-sm:row-span-3',
    door: 'top-1/2 -start-0.75 h-16 w-0.75 -translate-y-1/2 bg-background',
  },
  {
    id: 'hall-2',
    name: 'Hall 2',
    where: 'Hall 2',
    place: 'col-span-2 @max-sm:col-span-1',
    door: `top-1/3 -start-0.75 h-8 w-0.75 ${lit}`,
  },
  {
    id: 'hall-1',
    name: 'Hall 1',
    where: 'Hall 1',
    place: '',
    door: `-top-0.75 start-1/3 h-0.75 w-8 ${lit}`,
  },
  {
    id: 'office',
    name: 'Office',
    where: 'the office',
    place: '',
    door: `-top-0.75 start-1/3 h-0.75 w-8 ${lit}`,
  },
];

type Room = (typeof rooms)[number];
type RoomProps = { room: Room; on: boolean; onFlip: () => void };

const RoomOnPlan = ({ room: { name, place, door }, on, onFlip }: RoomProps) => (
  <Field
    className={`relative justify-between rounded-[3px] p-3 transition-colors @max-sm:p-2.5 ${place} ${on ? lit : dark}`}
  >
    <span aria-hidden="true" className={`absolute ${door}`} />
    <FieldLabel>{name}</FieldLabel>
    <div className="flex w-full items-center justify-between gap-2">
      {/* The switch says its state itself. */}
      <p aria-hidden="true" className="text-muted-foreground text-xs leading-4">
        {on ? 'On' : 'Off'}
      </p>
      <Switch checked={on} className="data-unchecked:bg-foreground/20" onCheckedChange={onFlip} />
    </div>
  </Field>
);

export function Switch16() {
  const [onIds, setOnIds] = useState(['warehouse', 'hall-1', 'office']);
  const [lastId, setLastId] = useState('hall-2');
  const last = rooms.find(({ id }) => id === lastId);

  const flip = (id: string) => {
    setOnIds((ids) => (ids.includes(id) ? ids.filter((one) => one !== id) : [...ids, id]));
    setLastId(id);
  };

  return (
    <Frame className="@container w-full max-w-md">
      <FrameHeader className="h-12 flex-row items-center justify-between gap-2 px-4 py-0">
        <FrameTitle>Lights, Dublin</FrameTitle>
        <p className="text-muted-foreground text-sm tabular-nums">
          {onIds.length} of {rooms.length} on
        </p>
      </FrameHeader>
      <FramePanel className="p-3 @max-sm:p-2">
        {/* The gaps between the rooms are the walls. */}
        <div className="grid h-66 grid-cols-[168fr_117fr_117fr] grid-rows-[156fr_99fr] gap-0.75 rounded-md bg-[color-mix(in_srgb,var(--background),var(--foreground)_40%)] p-0.75 @max-sm:h-72 @max-sm:grid-cols-2 @max-sm:grid-rows-3">
          {rooms.map((room) => (
            <RoomOnPlan
              key={room.id}
              on={onIds.includes(room.id)}
              onFlip={() => flip(room.id)}
              room={room}
            />
          ))}
        </div>
      </FramePanel>
      <FrameFooter className="flex items-center justify-between gap-4 ps-4 pe-1 pt-2 pb-1">
        <p aria-live="polite" className="text-muted-foreground text-sm">
          Lights are {onIds.includes(lastId) ? 'on' : 'off'} in {last?.where}
        </p>
        <Button onClick={() => flip(lastId)} variant="outline">
          Undo
        </Button>
      </FrameFooter>
    </Frame>
  );
}
