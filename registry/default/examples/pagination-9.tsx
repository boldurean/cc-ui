'use client';

import {
  Frame,
  FrameFooter,
  FrameHeader,
  FramePanel,
  FrameTitle,
} from '@/registry/default/ui/frame';
import { Meter, MeterIndicator, MeterTrack } from '@/registry/default/ui/meter';

const units = 42;

const racks = [
  { name: 'Rack A1', used: 38 },
  { name: 'Rack A2', used: 42 },
  { name: 'Rack A3', used: 21 },
  { name: 'Rack B1', used: 12 },
  { name: 'Rack B2', used: 0 },
];

const usedInAll = racks.reduce((sum, { used }) => sum + used, 0);

export function Pagination9() {
  return (
    <Frame className="w-full max-w-82">
      <FrameHeader className="h-12 flex-row items-center justify-between px-4 py-0">
        <FrameTitle>Racks in Cork</FrameTitle>
        <p className="text-muted-foreground text-sm">Units in use</p>
      </FrameHeader>
      <FramePanel className="overflow-hidden p-0">
        <ul className="text-sm tabular-nums">
          {racks.map(({ name, used }) => (
            <li className="flex h-13 items-center gap-4 border-t px-4 first:border-t-0" key={name}>
              <p className="flex-1 whitespace-nowrap font-medium">{name}</p>
              <Meter
                aria-label={`Units in use in ${name}`}
                className="w-22 shrink"
                getAriaValueText={() => `${used} of ${units}`}
                max={units}
                value={used}
              >
                <MeterTrack className="h-1.5 rounded-full">
                  <MeterIndicator className="rounded-full" />
                </MeterTrack>
              </Meter>
              <p className="w-14 shrink-0 whitespace-nowrap text-right">
                {used} of {units}
              </p>
            </li>
          ))}
        </ul>
      </FramePanel>
      <FrameFooter className="flex items-center justify-between gap-4 px-4 py-3 text-muted-foreground text-sm tabular-nums">
        <p>All {racks.length} racks</p>
        <p>
          {usedInAll} of {racks.length * units}
        </p>
      </FrameFooter>
    </Frame>
  );
}
