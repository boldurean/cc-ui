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

const taxRate = 0.23;

const lines = [
  { label: '2 rack servers, 1U', amount: 6840 },
  { label: '2 rail kits, 1U', amount: 25 },
  { label: 'Delivery', amount: 0 },
];

const euros = new Intl.NumberFormat('en-IE', { currency: 'EUR', style: 'currency' });
const net = lines.reduce((sum, { amount }) => sum + amount, 0);
const tax = net * taxRate;

export function DescriptionList5() {
  const [approved, setApproved] = useState(false);

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>Costs</CardTitle>
      </CardHeader>
      <CardPanel className="pb-2.5">
        <DescriptionList layout="between">
          {lines.map(({ label, amount }) => (
            <DescriptionItem key={label}>
              <DescriptionLabel>{label}</DescriptionLabel>
              <DescriptionValue>{amount === 0 ? 'Free' : euros.format(amount)}</DescriptionValue>
            </DescriptionItem>
          ))}
          <DescriptionItem>
            <DescriptionLabel>Tax, 23%</DescriptionLabel>
            <DescriptionValue>{euros.format(tax)}</DescriptionValue>
          </DescriptionItem>
          <DescriptionItem total>
            <DescriptionLabel>Total</DescriptionLabel>
            <DescriptionValue>{euros.format(net + tax)}</DescriptionValue>
          </DescriptionItem>
        </DescriptionList>
      </CardPanel>
      <CardFooter>
        <CardDescription aria-live="polite">
          {approved ? 'Approved by you, just now' : 'Paid within 30 days'}
        </CardDescription>
        <Button onClick={() => setApproved(!approved)} variant={approved ? 'outline' : 'default'}>
          {approved ? 'Undo' : 'Approve'}
        </Button>
      </CardFooter>
    </Card>
  );
}
