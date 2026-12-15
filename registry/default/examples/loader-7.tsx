'use client';

import { useEffect, useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';
import { Loader } from '@/registry/default/ui/loader';

const readings = [
  [
    { room: 'Hall 1', degrees: '21.4 °C' },
    { room: 'Hall 2', degrees: '22.0 °C' },
    { room: 'Battery room', degrees: '19.8 °C' },
  ],
  [
    { room: 'Hall 1', degrees: '21.6 °C' },
    { room: 'Hall 2', degrees: '21.9 °C' },
    { room: 'Battery room', degrees: '19.8 °C' },
  ],
];
const answerTime = 1500;

export function Loader7() {
  const [round, setRound] = useState(0);
  const [waiting, setWaiting] = useState(false);
  const shown = readings.at(round % readings.length) ?? [];

  useEffect(() => {
    if (!waiting) return undefined;
    const answer = window.setTimeout(() => {
      setRound((before) => before + 1);
      setWaiting(false);
    }, answerTime);
    return () => window.clearTimeout(answer);
  }, [waiting]);

  return (
    <Frame className="w-full max-w-md">
      <FrameHeader className="h-12 flex-row items-center gap-2.5 py-0 ps-4 pe-2">
        <FrameTitle>Temperature</FrameTitle>
        {waiting && <Loader label="Asking the sensors" size="compact" />}
        <Button
          className="ms-auto"
          disabled={waiting}
          onClick={() => setWaiting(true)}
          size="sm"
          variant="outline"
        >
          Refresh
        </Button>
      </FrameHeader>
      <FramePanel className="overflow-hidden p-0">
        <dl className="text-sm">
          {shown.map(({ room, degrees }) => (
            <div className="flex justify-between border-t px-4 py-3 first:border-t-0" key={room}>
              <dt>{room}</dt>
              <dd className="font-medium tabular-nums">{degrees}</dd>
            </div>
          ))}
        </dl>
      </FramePanel>
    </Frame>
  );
}
