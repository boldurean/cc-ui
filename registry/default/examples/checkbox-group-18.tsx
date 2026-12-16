'use client';

import { useState } from 'react';
import { Checkbox } from '@/registry/default/ui/checkbox';
import { CheckboxGroup } from '@/registry/default/ui/checkbox-group';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';
import { Label } from '@/registry/default/ui/label';

const tasks = [
  { id: 'firmware', name: 'Update firmware', minutes: 10 },
  { id: 'memory', name: 'Run memory test', minutes: 25 },
  { id: 'wipe', name: 'Wipe and reinstall', minutes: 40 },
  { id: 'label', name: 'Print label', minutes: 2 },
];

type Task = (typeof tasks)[number];

// Minutes since midnight.
const start = 14 * 60;
const handover = 15 * 60;

const clock = (minutes: number) =>
  `${Math.floor(minutes / 60)}:${String(minutes % 60).padStart(2, '0')}`;

const TaskRow = ({ id, name, minutes }: Task) => (
  <Label className="group h-12 gap-3 border-t px-4 first:border-t-0">
    <Checkbox value={id} />
    {name}
    <span className="ms-auto shrink-0 font-normal text-muted-foreground tabular-nums group-has-data-checked:text-foreground">
      {minutes} min
    </span>
  </Label>
);

const Hour = ({ work }: { work: Task[] }) => {
  const ready = start + work.reduce((sum, { minutes }) => sum + minutes, 0);
  const late = ready > handover;

  return (
    <div className="flex flex-col gap-2 border-t px-4 pt-4 pb-3.5">
      <div aria-hidden="true" className="flex h-2 gap-0.5 overflow-hidden rounded-full bg-input">
        {work.map(({ id, minutes }) => (
          <span
            className={`shrink-0 ${late ? 'bg-warning' : 'bg-primary'}`}
            key={id}
            style={{ width: `${(minutes / (handover - start)) * 100}%` }}
          />
        ))}
      </div>
      <div className="grid grid-cols-[1fr_auto_1fr] gap-2 whitespace-nowrap text-muted-foreground text-xs leading-4 tabular-nums">
        <p>
          <span className="@max-xs:sr-only">Start </span>
          {clock(start)}
        </p>
        <p
          aria-live="polite"
          className={`font-medium ${late ? 'text-warning-foreground' : 'text-foreground'}`}
        >
          Ready at {clock(ready)}
          {late && ', late'}
        </p>
        <p className="text-right">
          <span className="sr-only">Handover at </span>
          {clock(handover)}
        </p>
      </div>
    </div>
  );
};

export function CheckboxGroup18() {
  const [picked, setPicked] = useState(['firmware', 'memory']);
  const work = tasks.filter(({ id }) => picked.includes(id));

  return (
    <Frame className="@container w-full max-w-82">
      <FrameHeader className="h-12 flex-row items-center justify-between px-4 py-0">
        <FrameTitle>LT-1903</FrameTitle>
        <p className="text-muted-foreground text-sm tabular-nums">
          {work.reduce((sum, { minutes }) => sum + minutes, 0)} min
        </p>
      </FrameHeader>
      <FramePanel className="p-0">
        <CheckboxGroup
          aria-label="Work on LT-1903 before the handover"
          className="items-stretch gap-0"
          onValueChange={setPicked}
          value={picked}
        >
          {tasks.map((task) => (
            <TaskRow key={task.id} {...task} />
          ))}
        </CheckboxGroup>
        <Hour work={work} />
      </FramePanel>
    </Frame>
  );
}
