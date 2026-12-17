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

const changes = [
  { label: 'Amount', before: '1 server', after: '2 servers' },
  { label: 'Arrives', before: 'Tuesday', after: 'Thursday 17 December' },
  { label: 'Costs', before: '€3,432.50', after: '€6,865.00' },
];

const notes = {
  accepted: 'The order is changed',
  open: 'Nothing is changed yet',
  refused: 'The order stays as it was',
};

export function DescriptionList11() {
  const [answer, setAnswer] = useState<keyof typeof notes>('open');

  return (
    <Card className="@container w-full max-w-md">
      <CardHeader>
        <CardTitle>Changes to PO-48213</CardTitle>
        <CardDescription>Asked for by Fergal Coffey, today at 10:24</CardDescription>
      </CardHeader>
      <CardPanel className="pb-2.5">
        <DescriptionList>
          {changes.map(({ label, before, after }) => (
            <DescriptionItem key={label}>
              <DescriptionLabel>{label}</DescriptionLabel>
              <DescriptionValue>
                <span className="flex flex-wrap gap-x-2">
                  <del className="font-normal text-muted-foreground">
                    <span className="sr-only">Before: </span>
                    {before}
                  </del>
                  <ins className="no-underline">
                    <span className="sr-only">Now: </span>
                    {after}
                  </ins>
                </span>
              </DescriptionValue>
            </DescriptionItem>
          ))}
        </DescriptionList>
      </CardPanel>
      <CardFooter className="@max-xs:flex-wrap @max-xs:*:data-[slot=button]:flex-1">
        <CardDescription aria-live="polite" className="@max-xs:basis-full!">
          {notes[answer]}
        </CardDescription>
        <Button disabled={answer !== 'open'} onClick={() => setAnswer('refused')} variant="outline">
          Keep the old
        </Button>
        <Button disabled={answer !== 'open'} onClick={() => setAnswer('accepted')}>
          Accept
        </Button>
      </CardFooter>
    </Card>
  );
}
