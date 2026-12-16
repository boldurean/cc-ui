'use client';

import { useState } from 'react';
import { Badge } from '@/registry/default/ui/badge';
import { Button } from '@/registry/default/ui/button';
import {
  Frame,
  FrameFooter,
  FrameHeader,
  FramePanel,
  FrameTitle,
} from '@/registry/default/ui/frame';

const changes = {
  added: { label: 'Added', tone: 'success', light: 'bg-success' },
  changed: { label: 'Changed', tone: 'info', light: 'bg-info' },
  removed: { label: 'Removed', tone: 'error', light: 'bg-destructive' },
} as const;

type Port = { port: number; use: string; change?: keyof typeof changes };

const ports: Port[] = [
  { port: 12, use: 'Access point, floor 2', change: 'added' },
  { port: 14, use: 'From 1 to 10 Gbit/s', change: 'changed' },
  { port: 20, use: 'Old label printer', change: 'removed' },
  { port: 22, use: 'Link to Hall 2' },
];

const changeOf = (port: number) => ports.find((row) => row.port === port)?.change;

// 48 ports in four blocks of twelve. The odd ones are on top, the even ones below.
const blocks = [0, 12, 24, 36].map((start) => ({
  start,
  odd: [1, 3, 5, 7, 9, 11].map((step) => start + step),
}));

const answers = {
  back: { action: 'Send back', result: 'Sent back' },
  signed: { action: 'Sign off', result: 'Signed off' },
} as const;

type Answer = keyof typeof answers;

const answerIds: Answer[] = ['back', 'signed'];

const PortLight = ({ port }: { port: number }) => {
  const change = changeOf(port);
  const light = change === undefined ? 'bg-muted-foreground/64' : changes[change].light;

  return (
    <span className={`relative h-3 rounded-[2px] ${light}`}>
      {change !== undefined && (
        <span className="absolute top-full left-1/2 -translate-x-1/2 pt-1 font-semibold text-[.6875rem] text-muted-foreground leading-3.5 tabular-nums">
          {port}
        </span>
      )}
    </span>
  );
};

const SwitchFront = () => (
  <div
    aria-hidden="true"
    className="mb-1 flex gap-2 rounded-xl bg-foreground/8 px-4 pt-4.5 pb-7.5 @max-xs:px-3"
  >
    {blocks.map(({ start, odd }) => (
      <div className="grid flex-1 grid-cols-6 gap-x-0.5 gap-y-1" key={start}>
        {[...odd, ...odd.map((port) => port + 1)].map((port) => (
          <PortLight key={port} port={port} />
        ))}
      </div>
    ))}
  </div>
);

const PortRow = ({ port, use, change }: Port) => (
  <li className="flex min-h-11 items-center gap-3 border-t px-4 py-2 text-sm leading-5 first:border-t-0">
    <div className="flex min-w-0 flex-1 gap-x-3 @max-xs:flex-col">
      <p className="w-15 shrink-0 font-medium tabular-nums">Port {port}</p>
      <p className="text-muted-foreground">{change === 'removed' ? <del>{use}</del> : use}</p>
    </div>
    {change === undefined ? (
      <p className="text-muted-foreground text-xs">As before</p>
    ) : (
      <Badge variant={changes[change].tone}>{changes[change].label}</Badge>
    )}
  </li>
);

export function Badge26() {
  const [answer, setAnswer] = useState<Answer | null>(null);
  const shown = answerIds.filter((id) => answer === null || answer === id);

  return (
    <Frame className="@container w-full max-w-md">
      <FrameHeader className="h-12 flex-row items-center gap-2 px-4 py-0">
        <FrameTitle>Ports of SW-480</FrameTitle>
        <p className="text-muted-foreground text-sm">Dublin, Hall 1</p>
      </FrameHeader>
      <SwitchFront />
      <FramePanel className="overflow-hidden p-0">
        <ul>
          {ports.map((row) => (
            <PortRow {...row} key={row.port} />
          ))}
        </ul>
      </FramePanel>
      <FrameFooter className="flex items-center justify-between gap-x-4 gap-y-2 ps-4 pe-1 pt-2 pb-1 @max-xs:flex-col @max-xs:items-stretch @max-xs:ps-1">
        <p aria-live="polite" className="text-muted-foreground text-sm @max-xs:px-3">
          {answer === null ? '3 changes' : answers[answer].result}
        </p>
        <div className="flex gap-2 @max-xs:*:flex-1">
          {/* The button that was pressed stays and turns into Undo, so it keeps the focus. */}
          {shown.map((id) => (
            <Button
              key={id}
              onClick={() => setAnswer(answer === null ? id : null)}
              variant={answer === null && id === 'signed' ? 'default' : 'outline'}
            >
              {answer === null ? answers[id].action : 'Undo'}
            </Button>
          ))}
        </div>
      </FrameFooter>
    </Frame>
  );
}
