import { Link } from '@tanstack/react-router';
import { useState } from 'react';
import { slugOf } from '@/components/docs/kit/choices';
import { CopyButton } from '@/components/docs/kit/copy-button';
import { addCommand } from '@/components/docs/kit/install';
import { jobPictures } from '@/components/docs/kit/job-pictures';
import { type Job, jobs } from '@/components/docs/kit/jobs';
import { linkClassName } from '@/components/docs/kit/sections';
import {
  Select,
  SelectItem,
  SelectPopup,
  SelectTrigger,
  SelectValue,
} from '@/registry/default/ui/select';
import { Tabs, TabsList, TabsPanel, TabsTab } from '@/registry/default/ui/tabs';
import { CheckIcon, XIcon } from 'lucide-react';
import { cn } from 'cn';

// People pick what they need to do, and see the part that does it, the reasons, and the command that
// adds it. A row of jobs where there is room, a select where there is not.

const Command = ({ slug }: { slug: string }) => {
  const command = addCommand('npm', slug);
  return (
    <div className="mt-auto flex items-center gap-1 rounded-lg bg-muted ps-3 pe-1">
      <code className="wrap-anywhere min-w-0 flex-1 bg-transparent! py-2.5 font-mono text-foreground! text-xs leading-5">
        {/* The address stays in one piece, and goes to a line of its own when it has to. */}
        {command.slice(0, command.lastIndexOf(' '))}{' '}
        <span className="inline-block">{command.slice(command.lastIndexOf(' ') + 1)}</span>
      </code>
      <CopyButton value={command} />
    </div>
  );
};

const signs = {
  good: { icon: CheckIcon, className: 'text-success-foreground' },
  bad: { icon: XIcon, className: 'text-destructive-foreground' },
};

const Reason = ({ sign, text }: { sign: keyof typeof signs; text: string }) => {
  const { icon: Icon, className } = signs[sign];
  return (
    <li className="flex gap-2">
      <Icon aria-hidden="true" className={cn('mt-0.5 size-4 shrink-0 stroke-[2.5]', className)} />
      {text}
    </li>
  );
};

const Answer = ({ job, component, reasons, not }: Job) => {
  const slug = slugOf(component);

  return (
    // All answers lie in one place, so the page below never moves when people pick another job.
    <TabsPanel
      className="col-start-1 row-start-1 flex min-w-0 flex-col overflow-hidden rounded-xl bg-background shadow-[0_1px_3px_--theme(--color-black/8%)] focus-visible:ring-2 focus-visible:ring-ring data-ending-style:invisible data-ending-style:flex data-hidden:invisible dark:shadow-[0_0_0_1px_var(--border)]"
      keepMounted
      render={<div hidden={false} />}
      value={job}
    >
      <div
        aria-hidden="true"
        className="flex h-64 items-center justify-center overflow-hidden border-b bg-foreground/3 px-5 py-4 text-foreground"
        inert
      >
        {jobPictures[slug]}
      </div>
      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex items-baseline justify-between gap-3">
          <p className="font-semibold text-base text-foreground">{component}</p>
          <Link
            aria-label={`Guide for ${component.toLowerCase()}`}
            className={cn(linkClassName, 'text-sm font-medium')}
            params={{ _splat: slug }}
            to="/docs/$"
          >
            Guide
          </Link>
        </div>
        <ul className="mb-2 flex flex-col gap-1.5 text-muted-foreground text-sm leading-5">
          {reasons.map((reason) => (
            <Reason key={reason} sign="good" text={reason} />
          ))}
          <Reason sign="bad" text={not} />
        </ul>
        <Command slug={slug} />
      </div>
    </TabsPanel>
  );
};

type PickProps = { value: string; onPick: (job: string) => void };

const PickInSelect = ({ value, onPick }: PickProps) => (
  <div className="@2xl:hidden">
    <Select onValueChange={(next) => onPick(next ?? value)} value={value}>
      <SelectTrigger aria-label="What people need to do" className="w-full max-w-none">
        <SelectValue />
      </SelectTrigger>
      <SelectPopup>
        {jobs.map(({ job }) => (
          <SelectItem key={job} value={job}>
            {job}
          </SelectItem>
        ))}
      </SelectPopup>
    </Select>
  </div>
);

const PickInList = () => (
  <div className="w-58 shrink-0 @max-2xl:hidden">
    <TabsList
      aria-label="What people need to do"
      className="w-full items-stretch gap-y-0.5 rounded-none bg-transparent p-0"
    >
      {jobs.map(({ job }) => (
        <TabsTab className="h-9.5 px-3 sm:h-9.5 sm:px-3" key={job} value={job}>
          {job}
        </TabsTab>
      ))}
    </TabsList>
  </div>
);

export const StartFromJob = () => {
  const [value, setValue] = useState(jobs.at(0)?.job ?? '');

  return (
    <div className="not-prose @container my-6">
      <Tabs
        className="gap-2 rounded-2xl bg-muted p-2 @max-2xl:flex-col!"
        onValueChange={(next) => setValue(String(next))}
        orientation="vertical"
        value={value}
      >
        <PickInSelect onPick={setValue} value={value} />
        <PickInList />
        <div className="grid min-w-0 flex-1">
          {jobs.map((job) => (
            <Answer key={job.job} {...job} />
          ))}
        </div>
      </Tabs>
    </div>
  );
};
