'use client';

import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';
import { Meter, MeterIndicator, MeterTrack } from '@/registry/default/ui/meter';

const sites = [
  { name: 'Leeds', used: 864, units: 1200 },
  { name: 'Bristol', used: 1056, units: 1200 },
  { name: 'Cork', used: 480, units: 800 },
  { name: 'Dublin', used: 140, units: 400 },
];

const scaleEnd = 1200;
const scale = [
  { units: 0, shift: '' },
  { units: 400, shift: '-translate-x-1/2' },
  { units: 800, shift: '-translate-x-1/2' },
  { units: scaleEnd, shift: '-translate-x-full' },
];

const columns = 'grid grid-cols-[4rem_1fr_3.25rem] @max-sm:grid-cols-[3rem_1fr_2.75rem]';

const percentOfScale = (units: number) => `${(units / scaleEnd) * 100}%`;
const inWords = (amount: number) => amount.toLocaleString('en');
const usedInAll = sites.reduce((sum, { used }) => sum + used, 0);
const unitsInAll = sites.reduce((sum, { units }) => sum + units, 0);

const ScaleLines = () => (
  <div aria-hidden="true" className={`${columns} absolute inset-0`}>
    <div className="relative col-start-2">
      {scale.map(({ units }) => (
        <span
          className="absolute inset-y-0 w-px -translate-x-1/2 bg-border"
          key={units}
          style={{ left: percentOfScale(units) }}
        />
      ))}
    </div>
  </div>
);

const ScaleNumbers = () => (
  <div aria-hidden="true" className={`${columns} mt-2.5`}>
    <div className="relative col-start-2 h-4 text-muted-foreground text-xs leading-4 tabular-nums">
      {scale.map(({ units, shift }) => (
        <span
          className={`absolute top-0 ${shift}`}
          key={units}
          style={{ left: percentOfScale(units) }}
        >
          {inWords(units)}
        </span>
      ))}
    </div>
  </div>
);

const SiteRow = ({ name, used, units }: (typeof sites)[number]) => (
  <li className={`${columns} h-11 items-center text-sm`}>
    <span className="font-medium">{name}</span>
    <Meter
      aria-label={`Rack units used in ${name}`}
      className="rounded-full bg-background"
      getAriaValueText={() => `${inWords(used)} of ${inWords(units)}`}
      max={units}
      style={{ width: percentOfScale(units) }}
      value={used}
    >
      <MeterTrack className="h-2.5 rounded-full">
        <MeterIndicator className="rounded-full" />
      </MeterTrack>
    </Meter>
    <span className="text-end tabular-nums">{inWords(used)}</span>
  </li>
);

export function Meter13() {
  return (
    <Frame className="@container w-full max-w-md">
      <FrameHeader className="h-12 flex-row items-center justify-between px-4 py-0">
        <FrameTitle>Rack units used</FrameTitle>
        <p className="text-muted-foreground text-sm tabular-nums">
          {inWords(usedInAll)} of {inWords(unitsInAll)}
        </p>
      </FrameHeader>
      <FramePanel className="px-4">
        <div className="relative">
          <ScaleLines />
          <ul className="relative">
            {sites.map((site) => (
              <SiteRow key={site.name} {...site} />
            ))}
          </ul>
        </div>
        <ScaleNumbers />
      </FramePanel>
    </Frame>
  );
}
