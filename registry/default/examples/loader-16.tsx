'use client';

import { RefreshCwIcon } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Card, CardAction, CardHeader, CardPanel, CardTitle } from '@/registry/default/ui/card';
import { Loader } from '@/registry/default/ui/loader';

// One bar an hour, from 15:00 yesterday to 13:00 today.
const lastDay = [
  4, 3.8, 3.7, 3.5, 3.2, 3, 2.9, 2.7, 2.6, 2.6, 2.6, 2.6, 2.9, 3.3, 3.8, 4.3, 4.8, 5, 5.2, 5, 4.7,
  4.5, 4.3,
].map((power, index) => ({ hour: (15 + index) % 24, power }));

const readings = [
  { time: '14:10', power: 4.2 },
  { time: '14:11', power: 4.4 },
  { time: '14:12', power: 4.1 },
];
const hourAgo = 4.3;
const highest = 5.2;
const topOfChart = 5.8;
const answerTime = 3500;

const facts = [
  { name: 'An hour ago', value: `${hourAgo} kW` },
  { name: 'Highest today', value: `${highest} kW` },
  { name: 'Limit', value: '8 kW' },
];
const marks = ['15:00', '21:00', '3:00', '9:00'];

const barHeight = (power: number) => ({ height: `${(power / topOfChart) * 100}%` });

type ReadingProps = { power: number; waiting: boolean };

// The last bar is a dashed outline until its number is there.
const Chart = ({ power, waiting }: ReadingProps) => (
  <div aria-hidden="true">
    <div className="flex h-35 items-end gap-0.75 border-b">
      {lastDay.map(({ hour, power: then }) => (
        <span className="flex-1 rounded-t-xs bg-foreground/12" key={hour} style={barHeight(then)} />
      ))}
      <span
        className={`flex-1 rounded-t-xs ${waiting ? 'border border-loader border-b-0 border-dashed' : 'bg-loader'}`}
        style={barHeight(waiting ? hourAgo : power)}
      />
    </div>
    <div className="mt-2 flex justify-between text-muted-foreground text-xs tabular-nums">
      {marks.map((mark) => (
        <span key={mark}>{mark}</span>
      ))}
      <span className="text-foreground">Now</span>
    </div>
  </div>
);

// The strip is as wide as the number, so the unit never moves.
const PowerNow = ({ power, waiting }: ReadingProps) => (
  <p className="flex h-10 items-center gap-3 font-bold text-3xl tabular-nums tracking-tight">
    <span className="flex w-11.25">
      {waiting ? <Loader columns={8} label="Measuring the power" /> : power.toFixed(1)}
    </span>
    kW
  </p>
);

export function Loader16() {
  const [round, setRound] = useState(0);
  const [waiting, setWaiting] = useState(true);
  const { time, power } = readings.at(round % readings.length) ?? { time: '', power: hourAgo };

  useEffect(() => {
    if (!waiting) return undefined;
    const answer = window.setTimeout(() => setWaiting(false), answerTime);
    return () => window.clearTimeout(answer);
  }, [waiting]);

  const measure = () => {
    setRound(round + 1);
    setWaiting(true);
  };

  return (
    <Card className="w-full max-w-82">
      <CardHeader>
        <CardTitle>Power, Hall 1</CardTitle>
        <CardAction className="-me-1.5 gap-1">
          <span className="text-muted-foreground text-sm tabular-nums">{time}</span>
          <Button
            aria-label="Measure again"
            disabled={waiting}
            focusableWhenDisabled
            onClick={measure}
            size="icon-sm"
            variant="ghost"
          >
            <RefreshCwIcon aria-hidden="true" />
          </Button>
        </CardAction>
      </CardHeader>
      <CardPanel className="flex flex-col gap-3 pb-2.5">
        <PowerNow power={power} waiting={waiting} />
        <output className="sr-only">
          {waiting ? '' : `${power.toFixed(1)} kilowatts at ${time}`}
        </output>
        <Chart power={power} waiting={waiting} />
        <dl className="text-sm">
          {facts.map(({ name, value }) => (
            <div className="flex h-10 items-center justify-between border-t" key={name}>
              <dt className="text-muted-foreground">{name}</dt>
              <dd className="tabular-nums">{value}</dd>
            </div>
          ))}
        </dl>
      </CardPanel>
    </Card>
  );
}
