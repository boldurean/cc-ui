'use client';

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
import { Label } from '@/registry/default/ui/label';
import { Radio, RadioGroup } from '@/registry/default/ui/radio-group';

// From 22 December to 26 January there are six Tuesdays.
const ranges = {
  one: { name: 'Only this one', note: 'Tuesday 22 December', action: 'Move this check' },
  january: {
    name: 'Until the end of January',
    note: '6 checks, always on Tuesday',
    action: 'Move 6 checks',
  },
  all: { name: 'From now on', note: 'Every Tuesday', action: 'Move all checks' },
};

type Range = keyof typeof ranges;

const RangeOption = ({ id }: { id: Range }) => (
  <Label className="items-start gap-2.5 font-normal">
    <Radio className="mt-0.5" value={id} />
    <span>
      <span className="block font-medium text-sm leading-5">{ranges[id].name}</span>
      <span className="block text-muted-foreground text-xs leading-4">{ranges[id].note}</span>
    </span>
  </Label>
);

export function RadioGroup23() {
  const [range, setRange] = useState<Range>('january');

  return (
    <Card className="w-full max-w-82">
      <CardHeader>
        <CardTitle id="move-check">Move the rack check</CardTitle>
        <CardDescription className="tabular-nums">From 08:00 to 10:00</CardDescription>
      </CardHeader>
      <CardPanel>
        <RadioGroup
          aria-labelledby="move-check"
          className="gap-3.5"
          onValueChange={(value) => setRange(value as Range)}
          value={range}
        >
          <RangeOption id="one" />
          <RangeOption id="january" />
          <RangeOption id="all" />
        </RadioGroup>
      </CardPanel>
      <CardFooter className="justify-end">
        <Button onClick={() => setRange('january')} variant="outline">
          Cancel
        </Button>
        {/* As wide as its longest name, so Cancel stays in its place. */}
        <Button className="min-w-37 sm:min-w-33">{ranges[range].action}</Button>
      </CardFooter>
    </Card>
  );
}
