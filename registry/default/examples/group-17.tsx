'use client';

import { ChevronLeftIcon, ChevronRightIcon } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';
import { Group, GroupSeparator } from '@/registry/default/ui/group';

const days = [
  {
    weekday: 'Friday',
    date: '11 December',
    jobs: [
      { time: '08:30', name: 'Count the patch cables', place: 'Dublin, store room' },
      { time: '13:00', name: 'Take rack A2 apart', place: 'Dublin, hall 1' },
    ],
  },
  {
    weekday: 'Monday',
    date: '14 December',
    jobs: [
      { time: '09:00', name: 'Swap two power supplies', place: 'Cork, hall 1' },
      { time: '14:30', name: 'Label the uplinks', place: 'Cork, hall 1' },
    ],
  },
  {
    weekday: 'Tuesday',
    date: '15 December',
    jobs: [
      { time: '10:00', name: 'Mount four servers', place: 'Dublin, rack B4' },
      { time: '15:00', name: 'Test the power', place: 'Dublin, rack B4' },
    ],
  },
  {
    weekday: 'Wednesday',
    date: '16 December',
    jobs: [
      { time: '09:30', name: 'Receive 48 rail kits', place: 'Dublin, loading bay' },
      { time: '11:00', name: 'Replace a switch', place: 'Dublin, hall 2' },
    ],
  },
  {
    weekday: 'Thursday',
    date: '17 December',
    jobs: [
      { time: '08:00', name: 'Update the firewall', place: 'Cork, hall 1' },
      { time: '16:00', name: 'Hand out six laptops', place: 'Cork, front desk' },
    ],
  },
];

const today = days.findIndex(({ date }) => date === '15 December');

type DayProps = { shown: number; onShow: (day: number) => void };

const DayControls = ({ shown, onShow }: DayProps) => (
  <Group aria-label="Change the day">
    <Button
      aria-label="Day before"
      disabled={shown === 0}
      onClick={() => onShow(shown - 1)}
      size="icon-sm"
      variant="outline"
    >
      <ChevronLeftIcon aria-hidden="true" />
    </Button>
    <GroupSeparator />
    <Button onClick={() => onShow(today)} size="sm" variant="outline">
      Today
    </Button>
    <GroupSeparator />
    <Button
      aria-label="Day after"
      disabled={shown === days.length - 1}
      onClick={() => onShow(shown + 1)}
      size="icon-sm"
      variant="outline"
    >
      <ChevronRightIcon aria-hidden="true" />
    </Button>
  </Group>
);

export function Group17() {
  const [shown, setShown] = useState(today);
  const day = days.at(shown);

  return (
    <Frame className="@container w-full max-w-md">
      <FrameHeader className="h-12 flex-row items-center justify-between gap-3 ps-4 pe-2 py-0">
        <FrameTitle aria-live="polite" className="flex gap-x-1 @max-sm:flex-col">
          <span className="@max-sm:leading-4">{day?.weekday} </span>
          <span className="@max-sm:font-normal @max-sm:text-muted-foreground @max-sm:text-xs">
            {day?.date}
          </span>
        </FrameTitle>
        <DayControls onShow={setShown} shown={shown} />
      </FrameHeader>
      <FramePanel className="overflow-hidden p-0">
        <ul>
          {day?.jobs.map(({ time, name, place }) => (
            <li className="flex gap-4 border-t px-4 py-3 first:border-t-0" key={time}>
              <p className="text-muted-foreground text-sm tabular-nums leading-5">{time}</p>
              <div className="min-w-0">
                <p className="font-medium text-sm leading-5">{name}</p>
                <p className="text-muted-foreground text-xs leading-4">{place}</p>
              </div>
            </li>
          ))}
        </ul>
      </FramePanel>
    </Frame>
  );
}
