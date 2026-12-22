'use client';

import { defineChart, dot, lineY } from '@tanstack/charts';
import { decorative } from '@tanstack/charts/mark/decorative';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { tooltip } from '@tanstack/charts/tooltip';
import { TriangleAlertIcon } from 'lucide-react';
import { useState } from 'react';
import { Alert, AlertAction, AlertTitle } from '@/registry/default/ui/alert';
import { Button } from '@/registry/default/ui/button';
import {
  Card,
  CardDescription,
  CardHeader,
  CardPanel,
  CardTitle,
} from '@/registry/default/ui/card';
import { Chart } from '@/registry/default/ui/charts';

// Closed tickets since 8:00, hour by hour.
const rowsOf = (day: string, counts: number[]) =>
  counts.map((closed, index) => ({ day, closed, hour: 8 + index }));
const yesterday = rowsOf('Yesterday', [0, 6, 14, 21, 27, 30, 37, 45, 52, 58]);
const today = rowsOf('Today', [0, 8, 15, 24, 29, 35]);

const chartOf = (rows: typeof today) =>
  defineChart({
    marks: [
      lineY(yesterday, {
        x: 'hour',
        y: 'closed',
        stroke: 'var(--chart-gray)',
        strokeDasharray: '4 4',
        strokeWidth: 1.75,
      }),
      lineY(rows, { x: 'hour', y: 'closed', stroke: 'var(--chart-petrol)' }),
      decorative(
        dot(rows.slice(-1), { x: 'hour', y: 'closed', r: 4, fill: 'var(--chart-petrol)' })
      ),
    ],
    scales: {
      x: {
        scale: scaleLinear().domain([8, 17]),
        axis: { ticks: { values: [8, 11, 14, 17], format: (hour) => `${hour}:00` } },
      },
      y: { scale: scaleLinear().domain([0, 60]), grid: true, axis: { ticks: { count: 3 } } },
    },
    margin: { right: 18 },
    tooltip: {
      use: tooltip,
      items: [
        { field: 'day', label: 'Day' },
        { id: 'hour', label: 'Until', text: ({ datum }) => `${datum.hour}:00` },
        { id: 'closed', label: 'Closed', text: ({ datum }) => `${datum.closed}` },
      ],
    },
  });
const old = { asOf: '11:00', definition: chartOf(today.slice(0, 4)) };
const fresh = { asOf: '13:00', definition: chartOf(today) };

const useNumbers = () => {
  const [state, setState] = useState('old');
  const load = () => {
    setState('loading');
    setTimeout(() => setState('fresh'), 1200);
  };

  return { state, load, ...(state === 'fresh' ? fresh : old) };
};

export function MultipleCharts4() {
  const { state, load, asOf, definition } = useNumbers();
  const isOld = state !== 'fresh';

  return (
    <Card className="w-full max-w-82">
      <CardHeader>
        <CardTitle>Closed tickets</CardTitle>
        <CardDescription aria-live="polite">As of {asOf}</CardDescription>
      </CardHeader>
      <CardPanel className="grid gap-3">
        <Chart
          ariaLabel={`Closed tickets today until ${asOf}, next to yesterday`}
          className={isOld ? 'opacity-50' : undefined}
          definition={definition}
          height={150}
          initialWidth={286}
        />
        {isOld && (
          <Alert variant="warning">
            <TriangleAlertIcon aria-hidden="true" />
            <AlertTitle>These numbers are two hours old</AlertTitle>
            <AlertAction>
              <Button loading={state === 'loading'} onClick={load} size="sm" variant="outline">
                Try again
              </Button>
            </AlertAction>
          </Alert>
        )}
      </CardPanel>
    </Card>
  );
}
