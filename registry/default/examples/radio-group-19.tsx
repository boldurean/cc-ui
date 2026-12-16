'use client';

import { useState } from 'react';
import { Badge } from '@/registry/default/ui/badge';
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

// The laptop is bought on 15 December 2026, so each year of cover ends on the same day.
const lengths = {
  one: { name: '1 year', until: 2027, price: 'Included', action: 'Keep 1 year', liked: false },
  three: { name: '3 years', until: 2029, price: '€120', action: 'Add for €120', liked: true },
  five: { name: '5 years', until: 2031, price: '€210', action: 'Add for €210', liked: false },
};

type Length = keyof typeof lengths;

const years = [2027, 2028, 2029, 2030, 2031];

const covered = 'bg-foreground/20 group-has-data-checked:bg-primary';

const YearBar = ({ until }: { until: number }) => (
  <span aria-hidden="true" className="col-start-2 col-end-4 grid grid-cols-5 gap-[3px]">
    {years.map((year) => (
      <span
        className={`h-2 rounded-[3px] ${year <= until ? covered : 'bg-foreground/6'}`}
        key={year}
      />
    ))}
  </span>
);

const LengthOption = ({ id }: { id: Length }) => {
  const { name, until, price, liked } = lengths[id];

  return (
    <Label className="group grid grid-cols-[auto_1fr_auto] gap-x-2.5 gap-y-2 font-normal">
      <Radio value={id} />
      <span className="flex items-center gap-2 font-medium text-sm leading-5">
        {name}
        {liked && (
          <Badge className="@max-xs:hidden" variant="secondary">
            Most chosen
          </Badge>
        )}
      </span>
      <span className="text-sm leading-5 tabular-nums">{price}</span>
      <YearBar until={until} />
    </Label>
  );
};

// The years stand under the bars, so the room on the left is the radio and its gap.
const YearNames = () => (
  <div
    aria-hidden="true"
    className="mt-2 grid grid-cols-5 gap-[3px] ps-7 text-end text-muted-foreground text-xs leading-4 tabular-nums sm:ps-6.5"
  >
    {years.map((year) => (
      <span key={year}>{year}</span>
    ))}
  </div>
);

export function RadioGroup19() {
  const [length, setLength] = useState<Length>('three');
  const { until, action } = lengths[length];

  return (
    <Card className="@container w-full max-w-md">
      <CardHeader>
        <CardTitle id="warranty-length">Warranty</CardTitle>
        <CardDescription>Laptop, 14 inch, from today</CardDescription>
      </CardHeader>
      <CardPanel>
        <RadioGroup
          aria-labelledby="warranty-length"
          className="gap-8.5 pt-1.5"
          onValueChange={(value) => setLength(value as Length)}
          value={length}
        >
          <LengthOption id="one" />
          <LengthOption id="three" />
          <LengthOption id="five" />
        </RadioGroup>
        <YearNames />
      </CardPanel>
      <CardFooter className="@max-xs:flex-col @max-xs:items-stretch">
        <CardDescription aria-live="polite" className="tabular-nums @max-xs:py-1">
          Covered until 15 December {until}
        </CardDescription>
        <Button>{action}</Button>
      </CardFooter>
    </Card>
  );
}
