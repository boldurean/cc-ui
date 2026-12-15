'use client';

import { CalendarIcon, Trash2Icon, UserRoundPlusIcon, XIcon } from 'lucide-react';
import { type ReactElement, type ReactNode, useRef, useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Checkbox } from '@/registry/default/ui/checkbox';
import { CheckboxGroup } from '@/registry/default/ui/checkbox-group';
import { Label } from '@/registry/default/ui/label';
import { Menu, MenuItem, MenuPopup, MenuTrigger } from '@/registry/default/ui/menu';
import { Toolbar, ToolbarButton, ToolbarSeparator } from '@/registry/default/ui/toolbar';
import {
  Tooltip,
  TooltipPopup,
  TooltipProvider,
  TooltipTrigger,
} from '@/registry/default/ui/tooltip';

type Job = { id: string; name: string; person?: string; day?: string };

const firstJobs: Job[] = [
  { id: 'disk', name: 'Swap the disk in A4', person: 'Vasilii Boldurean' },
  { id: 'laptops', name: 'Wipe 6 old laptops' },
  { id: 'backup', name: 'Check the backup' },
  { id: 'unpack', name: 'Unpack PO-48205', person: 'Michael Lever' },
  { id: 'license', name: 'Renew the firewall license' },
];

const people = ['Vasilii Boldurean', 'Tim Collins', 'Michael Lever', 'Fergal Coffey'];

const days = [
  { name: 'Today', date: 'Tue 15 Dec' },
  { name: 'Tomorrow', date: 'Wed 16 Dec' },
  { name: 'Friday', date: 'Fri 18 Dec' },
];

const countJobs = (count: number) => (count === 1 ? '1 job' : `${count} jobs`);

const JobRow = ({ job: { id, name, person, day } }: { job: Job }) => (
  <li className="border-b">
    <Label className="flex min-h-13 cursor-pointer gap-3 px-4 py-1.5 font-normal text-sm/5 has-data-checked:bg-primary/4 sm:text-sm/5">
      <Checkbox value={id} />
      <span className="flex min-w-0 flex-1 items-center justify-between gap-x-4 @max-sm:flex-col @max-sm:items-start">
        {name}
        <span aria-live="polite" className="text-right text-muted-foreground @max-sm:text-left">
          {person ?? 'Nobody yet'}
          {day && <span className="block text-xs/4">{day}</span>}
        </span>
      </span>
    </Label>
  </li>
);

type IconToolProps = {
  label: string;
  children: ReactNode;
  onClick?: () => void;
  render?: ReactElement;
};

const iconButton = <Button size="icon" variant="ghost" />;

const IconTool = ({ label, children, onClick, render = iconButton }: IconToolProps) => (
  <Tooltip>
    <TooltipTrigger
      render={
        <ToolbarButton aria-label={label} onClick={onClick} render={render}>
          {children}
        </ToolbarButton>
      }
    />
    <TooltipPopup sideOffset={8}>{label}</TooltipPopup>
  </Tooltip>
);

const PersonMenu = ({ onPick }: { onPick: (person: string) => void }) => (
  <Menu>
    <ToolbarButton render={<MenuTrigger render={<Button variant="ghost" />} />}>
      <UserRoundPlusIcon aria-hidden="true" />
      <span className="@max-sm:sr-only">Give to</span>
    </ToolbarButton>
    <MenuPopup align="start" side="top">
      {people.map((person) => (
        <MenuItem key={person} onClick={() => onPick(person)}>
          {person}
        </MenuItem>
      ))}
    </MenuPopup>
  </Menu>
);

const DayMenu = ({ onPick }: { onPick: (day: string) => void }) => (
  <Menu>
    <IconTool label="Change the day" render={<MenuTrigger render={iconButton} />}>
      <CalendarIcon aria-hidden="true" />
    </IconTool>
    <MenuPopup align="start" side="top">
      {days.map(({ name, date }) => (
        <MenuItem key={name} onClick={() => onPick(date)}>
          {name}
          <span className="ms-auto ps-4 text-muted-foreground text-xs">{date}</span>
        </MenuItem>
      ))}
    </MenuPopup>
  </Menu>
);

type PickedToolsProps = {
  count: number;
  onChange: (change: Partial<Job>) => void;
  onDelete: () => void;
  onClear: () => void;
};

const PickedTools = ({ count, onChange, onDelete, onClear }: PickedToolsProps) => (
  <TooltipProvider>
    <Toolbar aria-label="Picked jobs" className="shadow-lg/5 @max-sm:gap-1">
      <p
        aria-live="polite"
        className="self-center whitespace-nowrap px-2 font-medium text-sm tabular-nums"
      >
        {count} picked
      </p>
      <ToolbarSeparator className="@max-sm:hidden" />
      <PersonMenu onPick={(person) => onChange({ person })} />
      <DayMenu onPick={(day) => onChange({ day })} />
      <IconTool label="Delete" onClick={onDelete}>
        <Trash2Icon aria-hidden="true" />
      </IconTool>
      <ToolbarSeparator className="@max-sm:hidden" />
      <IconTool label="Clear the picks" onClick={onClear}>
        <XIcon aria-hidden="true" />
      </IconTool>
    </Toolbar>
  </TooltipProvider>
);

export function Toolbar7() {
  const [jobs, setJobs] = useState(firstJobs);
  const [picked, setPicked] = useState(['laptops', 'backup', 'license']);
  const [removed, setRemoved] = useState<string[]>([]);
  const list = useRef<HTMLUListElement>(null);
  const shown = jobs.filter(({ id }) => !removed.includes(id));

  const change = (next: Partial<Job>) =>
    setJobs(jobs.map((job) => (picked.includes(job.id) ? { ...job, ...next } : job)));

  // The toolbar goes away with the last pick, so the focus moves back to the list.
  const clear = () => {
    setPicked([]);
    list.current?.focus();
  };

  const remove = () => {
    setRemoved(picked);
    setJobs(shown);
    clear();
  };

  return (
    <div className="@container w-full max-w-md overflow-hidden rounded-2xl border bg-background shadow-xs/5">
      <CheckboxGroup aria-label="Jobs" className="block" onValueChange={setPicked} value={picked}>
        <ul className="outline-none" ref={list} tabIndex={-1}>
          {shown.map((job) => (
            <JobRow job={job} key={job.id} />
          ))}
        </ul>
      </CheckboxGroup>
      <div className="flex h-20 items-center justify-center gap-2 px-2">
        {picked.length > 0 ? (
          <PickedTools count={picked.length} onChange={change} onClear={clear} onDelete={remove} />
        ) : (
          <output className="text-muted-foreground text-sm">
            {removed.length > 0
              ? `${countJobs(removed.length)} deleted`
              : 'Pick jobs to change them together'}
          </output>
        )}
        {picked.length === 0 && removed.length > 0 && (
          <Button onClick={() => setRemoved([])} size="sm" variant="ghost">
            Undo
          </Button>
        )}
      </div>
    </div>
  );
}
