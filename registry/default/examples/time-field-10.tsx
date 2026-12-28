'use client';

import { useState } from 'react';
import { addMinutes, lengthText } from '@/registry/default/lib/time';
import {
  Frame,
  FrameDescription,
  FrameHeader,
  FramePanel,
  FrameTitle,
} from '@/registry/default/ui/frame';
import { TimeField } from '@/registry/default/ui/time-field';

const firstJobs = [
  { name: 'Mail', minutes: 40, time: '22:00' },
  { name: 'Files', minutes: 80, time: '23:00' },
  { name: 'Tickets', minutes: 15, time: '01:00' },
  { name: 'Photos', minutes: 120, time: '01:30' },
];

export function TimeField10() {
  const [jobs, setJobs] = useState(firstJobs);
  const move = (name: string, time: string | null) =>
    setJobs(jobs.map((job) => (job.name === name && time ? { ...job, time } : job)));

  return (
    <Frame className="w-full max-w-82">
      <FrameHeader className="flex-row items-center justify-between">
        <FrameTitle>Backups each night</FrameTitle>
        <FrameDescription>Starts at</FrameDescription>
      </FrameHeader>
      <FramePanel className="p-0">
        <ul>
          {jobs.map(({ name, minutes, time }) => (
            <li
              className="flex min-h-13 items-center justify-between gap-3 border-t px-4 first:border-t-0"
              key={name}
            >
              <span className="flex min-w-0 flex-col">
                <span className="font-medium text-sm">{name}</span>
                <span className="text-muted-foreground text-xs">
                  {lengthText(minutes)}, until {addMinutes(time, minutes)}
                </span>
              </span>
              <TimeField
                aria-label={`${name} starts at`}
                className="w-18 shrink-0"
                locale="en-GB"
                onValueChange={(next) => move(name, next)}
                showTrigger={false}
                size="sm"
                value={time}
              />
            </li>
          ))}
        </ul>
      </FramePanel>
    </Frame>
  );
}
