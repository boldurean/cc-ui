'use client';

import { useEffect, useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardPanel,
  CardTitle,
} from '@/registry/default/ui/card';
import { Loader } from '@/registry/default/ui/loader';
import {
  Timeline,
  TimelineContent,
  TimelineHeader,
  TimelineItem,
  TimelineMarker,
  TimelineTime,
  TimelineTitle,
} from '@/registry/default/ui/timeline';

const steps = [
  'Image checked',
  'Server 1 starts again',
  'Server 2 starts again',
  'Server 3 starts again',
];
const secondsPerStep = 6;
const allSeconds = steps.length * secondsPerStep;

const timeOf = (index: number, current: number) => {
  if (index < current) return `${secondsPerStep} s`;
  return index === current ? 'Now' : 'Waiting';
};

const noteFor = (running: boolean, left: number) => {
  if (left === 0) return 'All servers are back';
  return running ? `About ${left} seconds left` : 'Stopped';
};

// A clock stands in for your servers.
export function Timeline10() {
  const [seconds, setSeconds] = useState(secondsPerStep * 2);
  const [running, setRunning] = useState(true);
  const done = seconds >= allSeconds;
  const active = running && !done;
  const current = Math.floor(seconds / secondsPerStep);

  useEffect(() => {
    if (!active) return undefined;
    const timer = setInterval(() => setSeconds((all) => all + 1), 1000);
    return () => clearInterval(timer);
  }, [active]);

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>New server image</CardTitle>
      </CardHeader>
      <CardPanel>
        <Timeline value={current + 1}>
          {steps.map((title, index) => (
            <TimelineItem key={title} step={index + 1}>
              <TimelineMarker />
              <TimelineContent>
                <TimelineHeader>
                  <TimelineTitle>{title}</TimelineTitle>
                  <TimelineTime>{timeOf(index, current)}</TimelineTime>
                </TimelineHeader>
                {index === current && active && (
                  <p className="flex items-center gap-2.5 rounded-xl bg-muted p-3 font-mono text-xs">
                    <Loader aria-hidden="true" size="compact" />
                    waiting for srv-dub-a4-0{index}
                  </p>
                )}
              </TimelineContent>
            </TimelineItem>
          ))}
        </Timeline>
      </CardPanel>
      <CardFooter>
        <CardDescription>{noteFor(running, allSeconds - seconds)}</CardDescription>
        <Button disabled={done} onClick={() => setRunning(!running)} variant="outline">
          {running ? 'Stop' : 'Go on'}
        </Button>
      </CardFooter>
    </Card>
  );
}
