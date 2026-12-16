'use client';

import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';
import {
  Menu,
  MenuPopup,
  MenuRadioGroup,
  MenuRadioItem,
  MenuTrigger,
} from '@/registry/default/ui/menu';

// How many bars of the icon are full. Urgent has a mark of its own.
const levels = {
  urgent: { name: 'Urgent', full: 0 },
  high: { name: 'High', full: 3 },
  normal: { name: 'Normal', full: 2 },
  low: { name: 'Low', full: 1 },
};

const bars = [
  { step: 1, x: 1, y: 8, height: 5 },
  { step: 2, x: 5.5, y: 5, height: 8 },
  { step: 3, x: 10, y: 2, height: 11 },
];

type Level = keyof typeof levels;
type Job = { id: string; name: string; place: string; level: Level };

const firstJobs: Job[] = [
  { id: 'disk', name: 'Swap a disk', place: 'Rack B2, Hall 1', level: 'urgent' },
  { id: 'firewall', name: 'Fit a firewall', place: 'Rack D1, Hall 2', level: 'normal' },
  { id: 'laptops', name: 'Wipe laptops', place: 'Floor 2', level: 'low' },
  { id: 'cables', name: 'Order cables', place: 'For Cork', level: 'low' },
  { id: 'backup', name: 'Check the backup', place: 'Hall 1', level: 'high' },
];

const UrgentMark = () => (
  <>
    <rect className="fill-destructive" height="12" rx="3.5" width="12" x="1" y="1" />
    <path
      className="stroke-white"
      d="M7 4V7.5M7 10V10.01"
      strokeLinecap="round"
      strokeWidth="1.5"
    />
  </>
);

const Bars = ({ full }: { full: number }) =>
  bars.map(({ step, ...place }) => (
    <rect
      className={step > full ? 'fill-foreground/20' : 'fill-foreground'}
      key={step}
      rx="1"
      width="3"
      {...place}
    />
  ));

const LevelIcon = ({ level }: { level: Level }) => (
  <svg aria-hidden="true" className="size-3.5 opacity-100" fill="none" viewBox="0 0 14 14">
    {level === 'urgent' ? <UrgentMark /> : <Bars full={levels[level].full} />}
  </svg>
);

const LevelMenu = ({ job, onPick }: { job: Job; onPick: (level: Level) => void }) => (
  <Menu>
    <MenuTrigger
      render={
        <Button
          aria-label={`${job.name}: ${levels[job.level].name}`}
          className="sm:text-sm"
          size="xs"
          variant={job.level === 'urgent' ? 'destructive-outline' : 'outline'}
        />
      }
    >
      <LevelIcon level={job.level} />
      {levels[job.level].name}
    </MenuTrigger>
    <MenuPopup align="end" className="w-36">
      <MenuRadioGroup onValueChange={onPick} value={job.level}>
        {Object.entries(levels).map(([id, { name }]) => (
          <MenuRadioItem className="pe-2" closeOnClick key={id} value={id}>
            <span className="flex items-center gap-2">
              <LevelIcon level={id as Level} />
              {name}
            </span>
          </MenuRadioItem>
        ))}
      </MenuRadioGroup>
    </MenuPopup>
  </Menu>
);

export function Menu24() {
  const [jobs, setJobs] = useState(firstJobs);
  const pick = (id: string, level: Level) =>
    setJobs(jobs.map((job) => (job.id === id ? { ...job, level } : job)));

  return (
    <Frame className="w-full max-w-82">
      <FrameHeader className="h-12 flex-row items-center justify-between px-4 py-0">
        <FrameTitle>Jobs today</FrameTitle>
        <p className="text-muted-foreground text-sm">Dublin</p>
      </FrameHeader>
      <FramePanel className="overflow-hidden p-0">
        <ul>
          {jobs.map((job) => (
            <li
              className="flex h-14.5 items-center justify-between gap-2 border-t px-4 first:border-t-0"
              key={job.id}
            >
              <div>
                <p className="font-medium text-sm leading-5">{job.name}</p>
                <p className="text-muted-foreground text-xs leading-4">{job.place}</p>
              </div>
              <LevelMenu job={job} onPick={(level) => pick(job.id, level)} />
            </li>
          ))}
        </ul>
      </FramePanel>
    </Frame>
  );
}
