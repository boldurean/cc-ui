'use client';

import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';
import { Toggle } from '@/registry/default/ui/toggle';

const disks = [15, 48, 81, 114];
const bays = [15, 26, 37, 48, 59, 70, 81, 92, 103, 114, 125, 136];
const fans = [31, 64, 97, 130];
const slots = [15, 31.5, 48, 64.5, 81, 97.5, 114, 130.5];
const part = 'fill-muted stroke-muted-foreground/64';

const servers = [
  {
    id: 'SR-110',
    name: 'Rack server, 1U',
    price: 3420,
    height: 16,
    inside: disks.map((x) => (
      <rect className={part} height="8" key={x} rx="1" width="28" x={x} y="4" />
    )),
  },
  {
    id: 'SR-220',
    name: 'Rack server, 2U',
    price: 5800,
    height: 32,
    inside: bays.map((x) => (
      <rect className={part} height="22" key={x} rx="1" width="7" x={x} y="5" />
    )),
  },
  {
    id: 'SR-440',
    name: 'GPU server, 4U',
    price: 38_000,
    height: 64,
    inside: (
      <>
        {fans.map((x) => (
          <g className="fill-none stroke-muted-foreground/64" key={x}>
            <circle cx={x} cy="21" r="13" />
            <circle cx={x} cy="21" r="4" />
          </g>
        ))}
        {slots.map((x) => (
          <rect className={part} height="16" key={x} rx="1" width="12" x={x} y="42" />
        ))}
      </>
    ),
  },
];

type Server = (typeof servers)[number];
type CardProps = { server: Server; picked: boolean; onPick: (picked: boolean) => void };

const noteFor = (picked: readonly Server[]) => {
  const notes = ['Pick two or more', 'Pick one more', picked.map(({ name }) => name).join(' and ')];
  return notes.at(picked.length) ?? 'All three models';
};

const Drawing = ({ height, inside }: Server) => (
  <div className="col-span-2 grid h-28 place-items-center rounded-lg bg-muted px-3 @max-xl:col-span-1 @max-xl:row-span-2 @max-xl:h-12 @max-xl:w-16 @max-xl:px-1.5 @max-2xs:hidden">
    <svg aria-hidden="true" className="w-full max-w-40" viewBox={`0 0 160 ${height}`}>
      <rect
        className="fill-background stroke-muted-foreground"
        height={height - 1}
        rx="2.5"
        width="159"
        x="0.5"
        y="0.5"
      />
      <path
        className="stroke-muted-foreground/64"
        d={`M9.5 1V${height - 1}M150.5 1V${height - 1}`}
      />
      <circle className="fill-success" cx="5" cy="5" r="1.25" />
      {inside}
    </svg>
  </div>
);

const ServerCard = ({ server, picked, onPick }: CardProps) => (
  <FramePanel className="grid grid-cols-[1fr_auto] items-center p-1 @max-xl:grid-cols-[auto_1fr_auto]">
    <Drawing {...server} />
    <div className="col-span-2 px-2 pt-3 @max-xl:col-span-1 @max-xl:col-start-2 @max-xl:self-end @max-xl:pt-0">
      <p className="font-medium text-sm leading-5">{server.name}</p>
      <p className="text-muted-foreground text-xs leading-4 @max-xl:hidden">{server.id}</p>
    </div>
    <p className="px-2 pt-3 pb-1 font-semibold text-sm tabular-nums leading-7 @max-xl:col-start-2 @max-xl:self-start @max-xl:py-0 @max-xl:font-normal @max-xl:leading-5">
      €{server.price.toLocaleString('en')}
    </p>
    <Toggle
      aria-label={`To compare: ${server.name}`}
      className="me-1 mt-3 mb-1 px-2 @max-xl:col-start-3 @max-xl:row-span-2 @max-xl:row-start-1 @max-xl:my-1"
      onPressedChange={onPick}
      pressed={picked}
      size="sm"
      variant="outline"
    >
      To compare
    </Toggle>
  </FramePanel>
);

export function Toggle14() {
  const [pickedIds, setPickedIds] = useState(['SR-220', 'SR-440']);
  const picked = servers.filter(({ id }) => pickedIds.includes(id));

  return (
    <Frame className="@container w-full max-w-2xl">
      <FrameHeader className="h-12 flex-row items-center justify-between px-4 py-0">
        <FrameTitle>Servers</FrameTitle>
        <p className="text-muted-foreground text-sm">{servers.length} models</p>
      </FrameHeader>
      <ul className="grid grid-cols-3 gap-1 @max-xl:grid-cols-1">
        {servers.map((server) => (
          <li key={server.id}>
            <ServerCard
              onPick={(add) =>
                setPickedIds(
                  add ? [...pickedIds, server.id] : pickedIds.filter((id) => id !== server.id)
                )
              }
              picked={pickedIds.includes(server.id)}
              server={server}
            />
          </li>
        ))}
      </ul>
      <FramePanel className="mt-1 flex items-center gap-x-3 gap-y-2 p-2 ps-4 @max-xl:flex-wrap">
        <div
          aria-live="polite"
          className="flex flex-1 items-center gap-x-3 text-sm @max-xl:flex-col @max-xl:items-start"
        >
          <p className="whitespace-nowrap font-semibold tabular-nums">{picked.length} to compare</p>
          <p className="text-muted-foreground @max-2xs:min-h-10">{noteFor(picked)}</p>
        </div>
        <Button
          disabled={picked.length === 0}
          focusableWhenDisabled
          onClick={() => setPickedIds([])}
          variant="ghost"
        >
          Clear
        </Button>
        <Button
          className="@max-xl:-ms-2 @max-xl:w-[calc(100%+--spacing(2))]"
          disabled={picked.length < 2}
          focusableWhenDisabled
        >
          Compare side by side
        </Button>
      </FramePanel>
    </Frame>
  );
}
