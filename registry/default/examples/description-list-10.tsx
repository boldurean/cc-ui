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
import {
  DescriptionItem,
  DescriptionLabel,
  DescriptionList,
  DescriptionValue,
} from '@/registry/default/ui/description-list';

const first = [
  { label: 'Model', value: 'Rack, 42U' },
  { label: 'Place', value: 'Dublin, Hall 1' },
  { label: 'Looked after by', value: 'Tim Collins' },
];

const rest = [
  { label: 'Height', value: '2,000 mm' },
  { label: 'Width', value: '600 mm' },
  { label: 'Depth', value: '1,070 mm' },
  { label: 'Carries', value: 'Up to 1,360 kg' },
  { label: 'Power', value: 'Two lines, 7 kW' },
];

export function DescriptionList10() {
  const [all, setAll] = useState(false);
  const facts = all ? [...first, ...rest] : first;

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>Rack A4</CardTitle>
      </CardHeader>
      <CardPanel className="pb-2.5">
        <DescriptionList id="rack-facts">
          {facts.map(({ label, value }) => (
            <DescriptionItem key={label}>
              <DescriptionLabel>{label}</DescriptionLabel>
              <DescriptionValue>{value}</DescriptionValue>
            </DescriptionItem>
          ))}
        </DescriptionList>
      </CardPanel>
      <CardFooter>
        <CardDescription>
          {facts.length} of {first.length + rest.length} facts
        </CardDescription>
        <Button
          aria-controls="rack-facts"
          aria-expanded={all}
          onClick={() => setAll(!all)}
          variant="outline"
        >
          {all ? 'Show less' : 'Show all'}
        </Button>
      </CardFooter>
    </Card>
  );
}
