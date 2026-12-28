'use client';

import { useState } from 'react';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';
import { Switch } from '@/registry/default/ui/switch';
import { TimeField } from '@/registry/default/ui/time-field';

type Day = { name: string; isOpen: boolean; from: string; until: string };

const firstDays: Day[] = [
  { name: 'Mon to Fri', isOpen: true, from: '08:00', until: '18:00' },
  { name: 'Saturday', isOpen: true, from: '09:00', until: '13:00' },
  { name: 'Sunday', isOpen: false, from: '10:00', until: '13:00' },
  { name: '24 December', isOpen: true, from: '08:00', until: '12:00' },
];

type HoursProps = { day: Day; onChange: (change: Partial<Day>) => void };

const Hours = ({ day: { name, from, until }, onChange }: HoursProps) => (
  <div className="flex items-center gap-1.5">
    <TimeField
      aria-label={`${name}, opens at`}
      className="w-16"
      locale="en-GB"
      onValueChange={(time) => time && onChange({ from: time })}
      showTrigger={false}
      size="sm"
      value={from}
    />
    <span aria-hidden="true" className="text-muted-foreground text-sm">
      –
    </span>
    <TimeField
      aria-label={`${name}, closes at`}
      className="w-16"
      locale="en-GB"
      onValueChange={(time) => time && onChange({ until: time })}
      showTrigger={false}
      size="sm"
      value={until}
    />
  </div>
);

export function TimeField16() {
  const [days, setDays] = useState(firstDays);
  const change = (name: string, next: Partial<Day>) =>
    setDays(days.map((day) => (day.name === name ? { ...day, ...next } : day)));

  return (
    <Frame className="w-full max-w-82">
      <FrameHeader>
        <FrameTitle>Warehouse, Dublin</FrameTitle>
      </FrameHeader>
      <FramePanel className="p-0">
        <ul>
          {days.map((day) => (
            <li
              className="flex min-h-12 flex-wrap items-center justify-between gap-x-2 gap-y-1 border-t px-3 py-1.5 first:border-t-0"
              key={day.name}
            >
              <span className="flex items-center gap-2.5">
                <Switch
                  aria-label={`${day.name}, open`}
                  checked={day.isOpen}
                  onCheckedChange={(isOpen) => change(day.name, { isOpen })}
                />
                <span className="whitespace-nowrap font-medium text-sm">{day.name}</span>
              </span>
              {day.isOpen ? (
                <Hours day={day} onChange={(next) => change(day.name, next)} />
              ) : (
                <span className="text-muted-foreground text-sm">Closed</span>
              )}
            </li>
          ))}
        </ul>
      </FramePanel>
    </Frame>
  );
}
