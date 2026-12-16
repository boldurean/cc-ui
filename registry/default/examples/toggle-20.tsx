'use client';

import { useState } from 'react';
import { Avatar, AvatarFallback } from '@/registry/default/ui/avatar';
import { Frame, FramePanel } from '@/registry/default/ui/frame';
import { Toggle } from '@/registry/default/ui/toggle';

const ticket = { name: 'Swap a disk', note: 'SSD, 960 GB · Rack B2, Cork', time: '13:00' };
const plannedJobs = [
  { time: '9:30', name: 'Fit a firewall' },
  { time: '11:00', name: 'Test a rack' },
];

const looks = {
  planned: 'text-foreground',
  added: 'border-primary bg-primary/4 text-primary dark:bg-primary/16',
  free: 'border-dashed text-muted-foreground',
} as const;

type JobProps = { time: string; name: string; look: keyof typeof looks };

const Job = ({ time, name, look }: JobProps) => (
  <li
    className={`rounded-md border px-2.5 py-1.5 transition-colors @max-sm:flex @max-sm:items-center @max-sm:gap-3 ${looks[look]}`}
  >
    <p className="text-muted-foreground text-xs tabular-nums leading-4 @max-sm:w-8">{time}</p>
    <p className="font-medium text-sm leading-5">{name}</p>
  </li>
);

const Visit = ({ needed }: { needed: boolean }) => (
  <FramePanel className="p-3">
    <div className="flex flex-wrap items-center gap-x-2 px-1 text-sm leading-5">
      <Avatar aria-hidden="true" className="[--avatar-size:--spacing(6)]">
        <AvatarFallback className="bg-jade-500/12 text-[.625rem] text-jade-700 dark:bg-jade-400/16 dark:text-jade-300">
          TC
        </AvatarFallback>
      </Avatar>
      <p className="flex-1 font-medium">Tim Collins in Cork</p>
      <p className="text-muted-foreground @max-sm:w-full @max-sm:ps-8">Thursday, 17 December</p>
    </div>
    <ul
      aria-live="polite"
      className="mt-3 grid grid-cols-3 gap-2 @max-sm:grid-cols-1 @max-sm:gap-1"
    >
      {plannedJobs.map((job) => (
        <Job key={job.time} look="planned" {...job} />
      ))}
      <Job
        look={needed ? 'added' : 'free'}
        name={needed ? ticket.name : 'Free'}
        time={ticket.time}
      />
    </ul>
  </FramePanel>
);

export function Toggle20() {
  const [needed, setNeeded] = useState(true);

  return (
    <Frame className="@container w-full max-w-md">
      <FramePanel className="flex items-center justify-between gap-3 py-2.5 ps-4 pe-3">
        <div>
          <p className="font-medium text-sm leading-5">{ticket.name}</p>
          <p className="text-muted-foreground text-xs leading-4">{ticket.note}</p>
        </div>
        <Toggle onPressedChange={setNeeded} pressed={needed} variant="outline">
          Needs a visit
        </Toggle>
      </FramePanel>
      <Visit needed={needed} />
    </Frame>
  );
}
