'use client';

import { useState } from 'react';
import {
  Frame,
  FrameDescription,
  FrameFooter,
  FrameHeader,
  FramePanel,
  FrameTitle,
} from '@/registry/default/ui/frame';
import { TimeField } from '@/registry/default/ui/time-field';

const lines = [
  { time: '07:55', text: 'Port 4 is up' },
  { time: '08:41', text: 'Port 12 lost its link' },
  { time: '08:43', text: 'Port 12 is back' },
  { time: '09:02', text: 'Fan 2 runs fast' },
  { time: '09:20', text: 'Fan 2 runs normally' },
  { time: '11:48', text: 'Settings saved' },
];

type Time = string | null;

export function TimeField17() {
  const [from, setFrom] = useState<Time>('08:40');
  const [until, setUntil] = useState<Time>('09:05');
  const found = lines.filter(
    ({ time }) => (from === null || time >= from) && (until === null || time <= until)
  );

  return (
    <Frame className="w-full max-w-82">
      <FrameHeader>
        <FrameTitle>Core switch, Hall 1</FrameTitle>
      </FrameHeader>
      <FramePanel className="p-0">
        <div className="flex min-h-12 items-center gap-2 px-3 text-muted-foreground text-sm">
          <span className="flex-1">Between</span>
          <TimeField
            aria-label="From"
            className="w-16"
            locale="en-GB"
            onValueChange={setFrom}
            showTrigger={false}
            size="sm"
            value={from}
          />
          <span>and</span>
          <TimeField
            aria-label="Until"
            className="w-16"
            locale="en-GB"
            onValueChange={setUntil}
            showTrigger={false}
            size="sm"
            value={until}
          />
        </div>
        <ul className="min-h-30">
          {found.map(({ time, text }) => (
            <li className="flex min-h-10 items-center gap-3 border-t px-3 text-sm" key={time}>
              <time className="font-mono text-muted-foreground text-xs">{time}</time>
              <span className="min-w-0 truncate font-medium">{text}</span>
            </li>
          ))}
        </ul>
      </FramePanel>
      <FrameFooter>
        <FrameDescription aria-live="polite">
          {found.length} of {lines.length} lines
        </FrameDescription>
      </FrameFooter>
    </Frame>
  );
}
