'use client';

import {
  Meter,
  MeterIndicator,
  MeterLabel,
  MeterTrack,
  MeterValue,
} from '@/registry/default/ui/meter';

export function MeterRanges() {
  return (
    <div className="flex flex-col gap-8">
      <Meter max={5} value={3}>
        <div className="flex items-center justify-between gap-2">
          <MeterLabel>Rating</MeterLabel>
          <MeterValue>{(_formatted, value) => `${value} / 5`}</MeterValue>
        </div>
        <MeterTrack>
          <MeterIndicator />
        </MeterTrack>
      </Meter>
      <Meter
        getAriaValueText={(_formatted, value) => `${value} Mbps`}
        max={1000}
        min={500}
        value={700}
      >
        <div className="flex items-center justify-between gap-2">
          <MeterLabel>Bandwidth</MeterLabel>
          <MeterValue>{(_formatted, value) => `${value} Mbps`}</MeterValue>
        </div>
        <MeterTrack>
          <MeterIndicator />
        </MeterTrack>
        <div
          aria-hidden="true"
          className="flex justify-between text-muted-foreground text-xs tabular-nums"
        >
          <span>500</span>
          <span>1000</span>
        </div>
      </Meter>
    </div>
  );
}
