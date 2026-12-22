'use client';

import { defineChart } from '@tanstack/charts';
import { focusDisabled } from '@tanstack/charts/focus/disabled';
import { pie, polar, radialArc } from '@tanstack/charts/polar';
import { useMemo, useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardPanel,
  CardTitle,
} from '@/registry/default/ui/card';
import { Chart } from '@/registry/default/ui/charts';

const limit = 1000;
const goodForCalls = 50;
const results = [680, 724, 655, 38];

const dialOf = (speed: number) =>
  defineChart({
    marks: [
      polar({
        radiusRatio: 1,
        scales: { angle: null, radius: null },
        marks: [
          radialArc(
            pie(
              [
                { id: 'speed', share: speed },
                { id: 'rest', share: limit - speed },
              ],
              { value: 'share', startAngle: -0.6 * Math.PI, endAngle: 0.6 * Math.PI }
            ),
            {
              innerRadius: ({ radius }) => radius * 0.82,
              cornerRadius: 4,
              fill: ({ id }) => (id === 'speed' ? 'var(--chart-petrol)' : 'var(--muted)'),
              key: 'id',
            }
          ),
        ],
      }),
    ],
    scales: { x: null, y: null },
    margin: 0,
    focus: focusDisabled,
    keyboard: false,
  });

export function PieChart14() {
  const [run, setRun] = useState(0);
  const [testing, setTesting] = useState(false);
  const speed = results.at(run % results.length) ?? 0;
  const definition = useMemo(() => dialOf(speed), [speed]);

  const test = () => {
    setTesting(true);
    setTimeout(() => {
      setRun(run + 1);
      setTesting(false);
    }, 1200);
  };

  return (
    <Card className="w-full max-w-82">
      <CardHeader>
        <CardTitle>Internet speed</CardTitle>
        <CardDescription>Second floor, just now</CardDescription>
      </CardHeader>
      <CardPanel className="relative">
        {/* The empty lower part of the circle is cut off. */}
        <div className="mx-auto h-28 w-43 overflow-hidden">
          <Chart
            ariaLabel={`${speed} of ${limit.toLocaleString('en')} megabits per second`}
            definition={definition}
            height={172}
            initialWidth={172}
          />
        </div>
        <p className="absolute inset-x-0 bottom-6 text-center text-muted-foreground text-xs">
          <span className="block font-bold text-3xl text-foreground tabular-nums">{speed}</span>
          of {limit.toLocaleString('en')} Mbit/s
        </p>
      </CardPanel>
      <CardFooter>
        <CardDescription aria-live="polite">
          {speed > goodForCalls ? 'Good for calls' : 'Too slow for calls'}
        </CardDescription>
        <Button loading={testing} onClick={test} size="sm" variant="outline">
          Test again
        </Button>
      </CardFooter>
    </Card>
  );
}
