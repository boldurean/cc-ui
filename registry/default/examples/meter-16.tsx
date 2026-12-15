'use client';

import { Card, CardAction, CardHeader, CardPanel, CardTitle } from '@/registry/default/ui/card';
import { Meter, MeterTrack } from '@/registry/default/ui/meter';

const room = { now: 22.4, min: 10, max: 35 };
const safe = { from: 18, to: 27 };

const toPercent = (degrees: number) => `${(degrees / (room.max - room.min)) * 100}%`;
const placeOf = (degrees: number) => ({ left: toPercent(degrees - room.min) });

const TemperatureMeter = () => (
  <Meter
    aria-label="Temperature in the server room"
    className="relative"
    getAriaValueText={() => `${room.now} °C, safe is ${safe.from} to ${safe.to} °C`}
    max={room.max}
    min={room.min}
    value={room.now}
  >
    <MeterTrack className="relative h-2.5 rounded-full">
      <span
        className="absolute inset-y-0 bg-[color-mix(in_srgb,var(--success)_35%,var(--background))]"
        style={{ ...placeOf(safe.from), width: toPercent(safe.to - safe.from) }}
      />
    </MeterTrack>
    <span
      className="absolute top-1/2 size-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-success-foreground ring-2 ring-background"
      style={placeOf(room.now)}
    />
  </Meter>
);

const TemperatureScale = () => (
  <div className="relative flex h-5 justify-between text-muted-foreground text-xs leading-5 tabular-nums">
    <span>{room.min} °C</span>
    <span className="absolute -translate-x-1/2" style={placeOf(safe.from)}>
      {safe.from}
    </span>
    <span
      className="absolute -translate-x-1/2 whitespace-nowrap font-medium text-success-foreground"
      style={placeOf((safe.from + safe.to) / 2)}
    >
      Safe<span className="@max-sm:hidden"> for servers</span>
    </span>
    <span className="absolute -translate-x-1/2" style={placeOf(safe.to)}>
      {safe.to}
    </span>
    <span>{room.max} °C</span>
  </div>
);

export function Meter16() {
  return (
    <Card className="@container w-full max-w-md">
      <CardHeader>
        <CardTitle>Server room, Dublin</CardTitle>
        <CardAction className="font-bold text-xl tabular-nums">{room.now} °C</CardAction>
      </CardHeader>
      <CardPanel className="flex flex-col gap-3">
        <TemperatureMeter />
        <TemperatureScale />
      </CardPanel>
    </Card>
  );
}
