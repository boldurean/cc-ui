'use client';

import { useId, useState } from 'react';
import { Card, CardAction, CardHeader, CardPanel, CardTitle } from '@/registry/default/ui/card';
import { Label } from '@/registry/default/ui/label';
import {
  NumberField,
  NumberFieldGroup,
  NumberFieldInput,
} from '@/registry/default/ui/number-field';
import { Slider } from '@/registry/default/ui/slider';

const highest = 100;
const barWidth = 5;

// Each bar holds the parts of five euros: €0 to €5, €5 to €10 and so on.
const bars = [4, 9, 14, 22, 30, 38, 44, 40, 32, 26, 20, 14, 11, 8, 6, 5, 3, 2, 1, 1].map(
  (parts, step) => ({ parts, start: step * barWidth })
);
const allParts = bars.reduce((sum, { parts }) => sum + parts, 0);
const mostParts = Math.max(...bars.map(({ parts }) => parts));

// How much of a bar lies in the price range, from 0 to 1.
const shareInRange = (start: number, from: number, to: number) =>
  Math.max(0, Math.min(to, start + barWidth) - Math.max(from, start)) / barWidth;

type PriceProps = {
  name: string;
  min: number;
  max: number;
  value: number;
  onCommit: (value: number | null) => void;
};

const Price = ({ name, onCommit, ...limits }: PriceProps) => {
  const id = useId();

  return (
    <NumberField
      {...limits}
      format={{ style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }}
      id={id}
      locale="en"
      onValueCommitted={onCommit}
      step={barWidth}
    >
      <NumberFieldGroup>
        <Label className="shrink-0 ps-3 font-normal text-muted-foreground" htmlFor={id}>
          {name}
        </Label>
        <NumberFieldInput className="ps-1 text-end font-medium" />
      </NumberFieldGroup>
    </NumberField>
  );
};

export function Slider26() {
  const [range, setRange] = useState<number | readonly number[]>([20, 60]);
  const [from = 0, to = highest] = [range].flat();
  const found = bars.reduce(
    (sum, { start, parts }) => sum + parts * shareInRange(start, from, to),
    0
  );

  return (
    <Card className="w-full max-w-82">
      <CardHeader>
        <CardTitle>Price of a part</CardTitle>
        <CardAction aria-live="polite" className="text-muted-foreground text-sm tabular-nums">
          {Math.round(found)} of {allParts} parts
        </CardAction>
      </CardHeader>
      <CardPanel>
        {/* The bars start and end where the middle of a thumb can go. */}
        <div aria-hidden="true" className="flex h-18 items-end gap-0.75 px-3 sm:px-2.5">
          {bars.map(({ start, parts }) => (
            <span
              className={`flex-1 rounded-t-xs transition-colors ${shareInRange(start, from, to) > 0 ? 'bg-primary/24' : 'bg-foreground/10'}`}
              key={start}
              style={{ height: `${(parts / mostParts) * 100}%` }}
            />
          ))}
        </div>
        <Slider
          className="mt-2"
          getAriaLabel={(index) => (index === 0 ? 'Lowest price' : 'Highest price')}
          getAriaValueText={(_, value) => `€${value}`}
          max={highest}
          minStepsBetweenValues={1}
          onValueChange={setRange}
          step={barWidth}
          value={[from, to]}
        />
        <div className="mt-5 flex gap-2">
          <Price
            max={to - barWidth}
            min={0}
            name="From"
            onCommit={(value) => setRange([value ?? 0, to])}
            value={from}
          />
          <Price
            max={highest}
            min={from + barWidth}
            name="To"
            onCommit={(value) => setRange([from, value ?? highest])}
            value={to}
          />
        </div>
      </CardPanel>
    </Card>
  );
}
