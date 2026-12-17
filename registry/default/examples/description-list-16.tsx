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
import { Skeleton } from '@/registry/default/ui/skeleton';

const facts = [
  { label: 'Supplier', value: 'Northlink', shape: 'w-24' },
  { label: 'Ordered by', value: 'Vasilii Boldurean', shape: 'w-32' },
  { label: 'Arrives', value: 'Monday 21 December', shape: 'w-38' },
  { label: 'Delivery to', value: 'Leeds, warehouse', shape: 'w-28' },
];

// The labels are known from the start, so only the values wait.
export function DescriptionList16() {
  const [loaded, setLoaded] = useState(false);

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>Order PO-48217</CardTitle>
      </CardHeader>
      <CardPanel className="pb-2.5">
        <DescriptionList aria-busy={!loaded}>
          {facts.map(({ label, value, shape }) => (
            <DescriptionItem key={label}>
              <DescriptionLabel>{label}</DescriptionLabel>
              <DescriptionValue>
                {loaded ? (
                  value
                ) : (
                  <>
                    <Skeleton className={`inline-block h-3 rounded-full ${shape}`} />
                    <span className="sr-only">Loading</span>
                  </>
                )}
              </DescriptionValue>
            </DescriptionItem>
          ))}
        </DescriptionList>
      </CardPanel>
      <CardFooter>
        <CardDescription aria-live="polite">
          {loaded ? 'Read just now' : 'Reading the order'}
        </CardDescription>
        <Button onClick={() => setLoaded(!loaded)} variant="outline">
          {loaded ? 'Read it again' : 'Show the order'}
        </Button>
      </CardFooter>
    </Card>
  );
}
