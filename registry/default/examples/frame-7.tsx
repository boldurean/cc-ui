'use client';

import { type ReactNode, useId, useState } from 'react';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';
import {
  Select,
  SelectItem,
  SelectPopup,
  SelectTrigger,
  SelectValue,
} from '@/registry/default/ui/select';
import { Switch } from '@/registry/default/ui/switch';

const notices = [
  { id: 'stock', name: 'Low stock', note: 'When a part drops below its minimum' },
  { id: 'late', name: 'Late visit', note: 'When an engineer runs more than 30 minutes behind' },
  { id: 'orders', name: 'New orders', note: 'Every order someone places in Dublin' },
  { id: 'day', name: 'The day in short', note: 'One email with everything that happened' },
  { id: 'news', name: 'News from suppliers', note: 'New prices and parts that are going away' },
];

const times = ['12:00', '15:00', '17:00', '19:00'];

type NoticeProps = {
  name: string;
  note: string;
  on: boolean;
  onChange: (on: boolean) => void;
  children?: ReactNode;
};

const Notice = ({ name, note, on, onChange, children }: NoticeProps) => {
  const id = useId();

  return (
    <li className="flex min-h-14 items-center gap-4 border-t px-4 py-2.5 first:border-t-0">
      <div className="flex min-w-0 flex-1 items-center gap-x-4 gap-y-2 @max-sm:flex-col @max-sm:items-start">
        <div className="min-w-0 flex-1">
          <label className="block font-medium text-sm leading-5" htmlFor={id}>
            {name}
          </label>
          <p className="text-muted-foreground text-xs leading-4" id={`${id}-note`}>
            {note}
          </p>
        </div>
        {children}
      </div>
      <Switch
        aria-describedby={`${id}-note`}
        checked={on}
        className="[--thumb-size:--spacing(4)]"
        id={id}
        onCheckedChange={onChange}
      />
    </li>
  );
};

const SendTime = ({ disabled }: { disabled: boolean }) => (
  <Select defaultValue="17:00" disabled={disabled}>
    <SelectTrigger aria-label="Send the day in short at" className="w-22 min-w-0">
      <SelectValue />
    </SelectTrigger>
    <SelectPopup>
      {times.map((time) => (
        <SelectItem key={time} value={time}>
          {time}
        </SelectItem>
      ))}
    </SelectPopup>
  </Select>
);

export function Frame7() {
  const [chosen, setChosen] = useState(['stock', 'late', 'day']);

  return (
    <Frame className="@container w-full max-w-2xl">
      <FrameHeader className="h-12 flex-row items-center justify-between gap-4 px-4 py-0">
        <FrameTitle>Email notices</FrameTitle>
        <p className="truncate text-muted-foreground text-sm">vasilii@example.com</p>
      </FrameHeader>
      <FramePanel className="overflow-hidden p-0">
        <ul>
          {notices.map(({ id, name, note }) => (
            <Notice
              key={id}
              name={name}
              note={note}
              on={chosen.includes(id)}
              onChange={(on) =>
                setChosen(on ? [...chosen, id] : chosen.filter((other) => other !== id))
              }
            >
              {id === 'day' && <SendTime disabled={!chosen.includes('day')} />}
            </Notice>
          ))}
        </ul>
      </FramePanel>
    </Frame>
  );
}
