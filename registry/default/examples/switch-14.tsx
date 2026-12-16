'use client';

import { useState } from 'react';
import { Avatar, AvatarFallback } from '@/registry/default/ui/avatar';
import { Field, FieldDescription, FieldLabel } from '@/registry/default/ui/field';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';
import { Switch } from '@/registry/default/ui/switch';

// Leeds uses 10 a day. 340 today, so 50 are left on 13 January and none on 18 January.
const states = {
  on: {
    note: '200 more when fewer than 50 are left',
    copy: 'Fergal Coffey gets a copy',
    chart: 'Stock falls to 50 on 13 January, then 200 more come in',
  },
  off: {
    note: 'Runs out on 18 January',
    copy: 'Fergal Coffey orders by hand',
    chart: 'Stock falls to 0 on 18 January',
  },
};

const Refill = () => (
  <>
    <path
      className="stroke-muted-foreground/64"
      d="M207.5 59L264 82.5"
      strokeDasharray="1 5"
      strokeWidth="2"
    />
    <path className="stroke-primary" d="M207.5 96.5V59" strokeWidth="2" />
    <circle className="fill-primary" cx="207.5" cy="59" r="4" />
  </>
);

const RunsOut = () => (
  <>
    <path
      className="stroke-muted-foreground/64"
      d="M207.5 96.5L230 106"
      strokeDasharray="1 5"
      strokeWidth="2"
    />
    <circle className="fill-destructive" cx="230" cy="106" r="4" />
  </>
);

const StockLine = ({ on }: { on: boolean }) => (
  <svg
    aria-label={states[on ? 'on' : 'off'].chart}
    className="block w-full fill-none"
    role="img"
    strokeLinecap="round"
    viewBox="0 0 278 112"
  >
    <path className="stroke-border" d="M14 106.5h250" />
    <path className="stroke-muted-foreground/40" d="M14 96.5h250" strokeDasharray="2 4" />
    <path className="stroke-muted-foreground" d="M14 16L77 42" strokeWidth="2" />
    <path
      className="stroke-muted-foreground/64"
      d="M77 42L207.5 96.5"
      strokeDasharray="1 5"
      strokeWidth="2"
    />
    {on ? <Refill /> : <RunsOut />}
    <circle className="fill-muted-foreground" cx="77" cy="42" r="4" />
  </svg>
);

// Places in percent from the left, the same as on the line above.
const Days = ({ on }: { on: boolean }) => (
  <div aria-hidden="true" className="relative h-4 text-muted-foreground text-xs leading-4">
    <span className="absolute left-[5%]">1 Dec</span>
    <span className="absolute left-[27.7%] -translate-x-1/2">Today</span>
    <span
      className={`absolute -translate-x-1/2 ${on ? 'left-[74.6%]' : 'left-[82.7%] font-medium text-destructive-foreground'}`}
    >
      {on ? '13 Jan' : '18 Jan'}
    </span>
  </div>
);

const Chart = ({ on }: { on: boolean }) => (
  <div className="relative m-1 rounded-lg bg-muted pt-2.5 pb-2.5">
    <div className="relative">
      <StockLine on={on} />
      <span
        aria-hidden="true"
        className={`absolute top-[28%] left-[74.6%] -translate-x-1/2 font-semibold text-primary text-xs leading-4 ${on ? '' : 'invisible'}`}
      >
        +200
      </span>
    </div>
    <Days on={on} />
  </div>
);

export function Switch14() {
  const [on, setOn] = useState(true);
  const { note, copy } = states[on ? 'on' : 'off'];

  return (
    <Frame className="@container w-full max-w-82">
      <FrameHeader className="h-12 flex-row items-center justify-between gap-2 px-4 py-0">
        <FrameTitle>Patch cable, 3 m</FrameTitle>
        <p className="text-muted-foreground text-sm">340 in Leeds</p>
      </FrameHeader>
      <FramePanel className="overflow-hidden p-0">
        <Chart on={on} />
        <Field className="flex-row items-center gap-3 px-4 py-3">
          <div className="grid min-w-0 flex-1 gap-1">
            <FieldLabel>Reorder automatically</FieldLabel>
            <FieldDescription aria-live="polite" className="@max-xs:min-h-8">
              {note}
            </FieldDescription>
          </div>
          <Switch checked={on} onCheckedChange={setOn} />
        </Field>
        <div className="flex items-center gap-3 border-t px-4 py-3">
          <Avatar aria-hidden="true" className="[--avatar-size:--spacing(7)]">
            <AvatarFallback className="bg-ember-400/12 text-[.625rem] text-ember-700 dark:bg-ember-300/16 dark:text-ember-300">
              FC
            </AvatarFallback>
          </Avatar>
          <p aria-live="polite" className="font-medium text-sm">
            {copy}
          </p>
        </div>
      </FramePanel>
    </Frame>
  );
}
