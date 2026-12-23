'use client';

import { defineChart, dot, lineY } from '@tanstack/charts';
import { focusDisabled } from '@tanstack/charts/focus/disabled';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { useState } from 'react';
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
import { Label } from '@/registry/default/ui/label';
import { Radio, RadioGroup } from '@/registry/default/ui/radio-group';

const chartOf = (prices: number[], color: string) => {
  const points = prices.map((price, index) => ({ index, price }));

  return defineChart({
    marks: [
      lineY(points, { x: 'index', y: 'price', stroke: color, strokeWidth: 1.75 }),
      dot(points.slice(-1), { x: 'index', y: 'price', r: 2.5, fill: color }),
    ],
    scales: {
      x: { scale: scaleLinear, axis: false },
      y: { scale: scaleLinear().domain([180, 215]), axis: false },
    },
    margin: 4,
    focus: focusDisabled,
    keyboard: false,
  });
};

// Both lines have one scale, so people can compare them.
const suppliers = [
  { name: 'Hartmann', prices: [214, 211, 212, 204, 206, 199, 196, 192, 189] },
  { name: 'Northlink', prices: [181, 183, 180, 186, 188, 187, 192, 194, 196] },
].map(({ name, prices }) => ({
  name,
  before: prices.at(0) ?? 0,
  now: prices.at(-1) ?? 0,
  strong: chartOf(prices, 'var(--chart-petrol)'),
  quiet: chartOf(prices, 'var(--chart-gray)'),
}));

export function Sparkline7() {
  const [picked, setPicked] = useState('Hartmann');

  return (
    <Card className="w-full max-w-82">
      <CardHeader>
        <CardTitle id="who-delivers">Who delivers the screens</CardTitle>
        <CardDescription>Price of one, last 9 months</CardDescription>
      </CardHeader>
      <CardPanel>
        <RadioGroup
          aria-labelledby="who-delivers"
          onValueChange={(value) => setPicked(String(value))}
          value={picked}
        >
          {suppliers.map(({ name, before, now, strong, quiet }) => (
            <Label className="flex items-center gap-2 font-normal" key={name}>
              <Radio value={name} />
              <span className="flex-1">{name}</span>
              <Chart
                ariaLabel={`from €${before} to €${now}`}
                className="w-20"
                definition={name === picked ? strong : quiet}
                height={28}
                initialWidth={80}
              />
              <span className="w-10 text-right font-medium tabular-nums">€{now}</span>
            </Label>
          ))}
        </RadioGroup>
      </CardPanel>
      <CardFooter className="justify-end">
        <Button size="sm" variant="outline">
          Order 20 screens
        </Button>
      </CardFooter>
    </Card>
  );
}
