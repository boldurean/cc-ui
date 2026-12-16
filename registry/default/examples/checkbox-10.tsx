'use client';

import { PlusIcon } from 'lucide-react';
import type { FocusEvent, FormEvent } from 'react';
import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Checkbox } from '@/registry/default/ui/checkbox';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';
import { Input } from '@/registry/default/ui/input';
import { Label } from '@/registry/default/ui/label';

type Job = { id: string; name: string; time: string; done: boolean };

const firstJobs: Job[] = [
  { id: 'disk', name: 'Swap the disk in rack B2', time: '8:30', done: true },
  { id: 'laptop', name: 'Set up a laptop for a new starter', time: '9:15', done: true },
  { id: 'power', name: 'Test the power in rack C1', time: '11:00', done: false },
  { id: 'labels', name: 'Print 14 device labels', time: '13:30', done: false },
  { id: 'visit', name: 'Plan the visit to Cork', time: '15:00', done: false },
];

const JobRow = ({ job, onTick }: { job: Job; onTick: (done: boolean) => void }) => (
  <li className="border-b">
    <Label className="flex min-h-12.5 gap-3 px-4 py-3 leading-5 has-data-checked:font-normal has-data-checked:text-muted-foreground sm:leading-5">
      <Checkbox checked={job.done} onCheckedChange={onTick} />
      <span className="min-w-0 flex-1">{job.name}</span>
      <span className="shrink-0 font-normal text-muted-foreground tabular-nums">{job.time}</span>
    </Label>
  </li>
);

// Stays the same function, so the field takes the focus once and not on every key.
const takeFocus = (input: HTMLInputElement | null) => {
  input?.focus();
};

const NewJob = ({ onAdd, onLeave }: { onAdd: (name: string) => void; onLeave: () => void }) => {
  const [name, setName] = useState('');

  const add = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    event.currentTarget.querySelector('input')?.focus();
    if (name.trim() === '') return;
    onAdd(name.trim());
    setName('');
  };

  // An empty field that people leave turns back into the button.
  const leave = ({ currentTarget, relatedTarget }: FocusEvent<HTMLInputElement>) =>
    name === '' && !currentTarget.form?.contains(relatedTarget) && onLeave();

  return (
    <form className="flex h-12 items-center gap-3 ps-4 pe-2.5" onSubmit={add}>
      <Label className="shrink-0" htmlFor="new-job">
        New job
      </Label>
      <Input
        id="new-job"
        onBlur={leave}
        onValueChange={setName}
        placeholder="e.g. Check the fans"
        ref={takeFocus}
        size="sm"
        value={name}
      />
      <Button size="sm" type="submit">
        Add
      </Button>
    </form>
  );
};

export function Checkbox10() {
  const [jobs, setJobs] = useState(firstJobs);
  const [adding, setAdding] = useState(false);
  const done = jobs.filter((job) => job.done).length;

  const tick = (id: string, isDone: boolean) =>
    setJobs(jobs.map((job) => (job.id === id ? { ...job, done: isDone } : job)));
  const add = (name: string) =>
    setJobs([...jobs, { id: `new-${jobs.length}`, name, time: 'Any time', done: false }]);

  return (
    <Frame className="w-full max-w-md">
      <FrameHeader className="h-12 flex-row items-center justify-between gap-4 px-4 py-0">
        <FrameTitle>Tuesday, 15 December</FrameTitle>
        <p
          aria-live="polite"
          className="whitespace-nowrap text-muted-foreground text-sm tabular-nums"
        >
          {done} of {jobs.length} done
        </p>
      </FrameHeader>
      <FramePanel className="overflow-hidden p-0">
        <ul>
          {jobs.map((job) => (
            <JobRow job={job} key={job.id} onTick={(isDone) => tick(job.id, isDone)} />
          ))}
        </ul>
        {adding ? (
          <NewJob onAdd={add} onLeave={() => setAdding(false)} />
        ) : (
          <Button
            className="h-12 w-full justify-start rounded-none px-4 font-normal text-muted-foreground *:data-[slot=button-label]:gap-3 focus-visible:ring-inset focus-visible:ring-offset-0 sm:h-12 [&_svg]:mx-0"
            onClick={() => setAdding(true)}
            variant="ghost"
          >
            <PlusIcon aria-hidden="true" />
            Add a job
          </Button>
        )}
      </FramePanel>
    </Frame>
  );
}
