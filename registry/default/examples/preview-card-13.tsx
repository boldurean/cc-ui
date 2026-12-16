'use client';

import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';
import { Meter, MeterIndicator, MeterTrack } from '@/registry/default/ui/meter';
import {
  PreviewCard,
  PreviewCardCreateHandle,
  PreviewCardPopup,
  PreviewCardTrigger,
} from '@/registry/default/ui/preview-card';

const rackUnits = 42;

const devices = [
  { device: 'SR-440', units: 4 },
  { device: 'SR-220', units: 2 },
  { device: 'SW-480', units: 1 },
  { device: 'FW-100', units: 1 },
];

// One list per rack: how many of each device, in the order of the devices above.
const hall = {
  A: [
    [5, 5, 2, 2],
    [4, 6, 2, 2],
    [3, 6, 1, 1],
    [5, 8, 1, 1],
    [2, 5, 1, 1],
    [4, 6, 1, 1],
    [6, 4, 2, 2],
    [3, 5, 1, 1],
  ],
  B: [
    [6, 5, 2, 1],
    [4, 4, 2, 1],
    [5, 5, 2, 1],
    [3, 6, 2, 2],
    [2, 6, 1, 1],
    [4, 8, 2, 1],
    [2, 4, 2, 1],
    [4, 6, 2, 1],
  ],
  C: [
    [3, 5, 2, 1],
    [0, 1, 2, 1],
    [6, 6, 2, 1],
    [3, 7, 2, 1],
    [5, 5, 1, 1],
    [1, 5, 1, 1],
    [6, 4, 1, 1],
    [3, 4, 2, 1],
  ],
  D: [
    [5, 4, 1, 1],
    [7, 3, 1, 1],
    [2, 3, 2, 1],
    [4, 5, 1, 1],
    [7, 4, 1, 1],
    [2, 6, 2, 2],
    [1, 2, 1, 1],
    [6, 3, 2, 1],
  ],
};

const toRack = (name: string, counts: number[]) => {
  const lines = devices
    .map(({ device, units }, place) => ({ device, units, count: counts.at(place) ?? 0 }))
    .filter(({ count }) => count > 0)
    .map(({ device, units, count }) => ({ device, count, units: count * units }));

  return { name, lines, used: lines.reduce((sum, { units }) => sum + units, 0) };
};

type Rack = ReturnType<typeof toRack>;

const racks = Object.entries(hall).flatMap(([row, places]) =>
  places.map((counts, place) => toRack(`${row}${place + 1}`, counts))
);

// All racks share one card, so it slides along when the pointer moves to the next rack.
const rackCard = PreviewCardCreateHandle<Rack>();

const toWords = (used: number) => `${used} of ${rackUnits} units used`;

const RackCard = ({ rack: { name, lines, used } }: { rack: Rack }) => (
  <div className="flex flex-col gap-3">
    <div>
      <p className="font-semibold text-base leading-5">Rack {name}</p>
      <p className="text-muted-foreground tabular-nums">{toWords(used)}</p>
    </div>
    <Meter
      aria-label="Space in the rack"
      getAriaValueText={() => toWords(used)}
      max={rackUnits}
      value={used}
    >
      <MeterTrack className="h-1.5 rounded-full">
        <MeterIndicator className="rounded-full" />
      </MeterTrack>
    </Meter>
    <dl className="flex flex-col gap-2 tabular-nums">
      {lines.map(({ device, count, units }) => (
        <div className="flex" key={device}>
          <dt className="flex-1">{device}</dt>
          <dd className="w-8 text-end text-muted-foreground">× {count}</dd>
          <dd className="w-14 text-end">{units}U</dd>
        </div>
      ))}
      <div className="flex justify-between border-t pt-2.5 font-medium">
        <dt>Free</dt>
        <dd>{rackUnits - used}U</dd>
      </div>
    </dl>
  </div>
);

const RackLink = ({ rack }: { rack: Rack }) => (
  <PreviewCardTrigger
    className="group/rack flex h-14 flex-col justify-between rounded-md border bg-background p-2 text-xs leading-4 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 focus-visible:ring-offset-background data-popup-open:border-primary data-popup-open:bg-primary/4"
    handle={rackCard}
    href={`#rack-${rack.name.toLowerCase()}`}
    payload={rack}
  >
    <span className="underline-offset-2 group-hover/rack:underline group-data-popup-open/rack:text-primary group-data-popup-open/rack:underline">
      {rack.name}
      <span className="sr-only">, {toWords(rack.used)}</span>
    </span>
    <span aria-hidden="true" className="h-1 overflow-hidden rounded-full bg-input">
      <span
        className="block h-full rounded-full bg-muted-foreground/40 group-data-popup-open/rack:bg-primary"
        style={{ width: `${(rack.used / rackUnits) * 100}%` }}
      />
    </span>
  </PreviewCardTrigger>
);

export function PreviewCard13() {
  return (
    <Frame className="@container w-full max-w-2xl">
      <FrameHeader className="h-12 flex-row items-center justify-between gap-3 px-4 py-0">
        <FrameTitle>Hall 1, Dublin</FrameTitle>
        <p className="text-muted-foreground text-sm">{racks.length} racks</p>
      </FrameHeader>
      <FramePanel className="@max-md:p-3">
        <ul aria-label="Racks" className="grid grid-cols-8 gap-2 @max-md:grid-cols-4">
          {racks.map((rack) => (
            <li key={rack.name}>
              <RackLink rack={rack} />
            </li>
          ))}
        </ul>
        <PreviewCard handle={rackCard}>
          {({ payload: rack }) => (
            <PreviewCardPopup className="w-57">
              {rack !== undefined && <RackCard rack={rack} />}
            </PreviewCardPopup>
          )}
        </PreviewCard>
      </FramePanel>
    </Frame>
  );
}
