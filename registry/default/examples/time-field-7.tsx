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
import { Field, FieldLabel } from '@/registry/default/ui/field';
import {
  Select,
  SelectItem,
  SelectPopup,
  SelectTrigger,
  SelectValue,
} from '@/registry/default/ui/select';
import { TimeField } from '@/registry/default/ui/time-field';

const days = [
  { value: 'wed', label: 'Wed, 16 December', closes: '18:00' },
  { value: 'thu', label: 'Thu, 17 December', closes: '18:00' },
  { value: 'sat', label: 'Sat, 19 December', closes: '13:00' },
];

export function TimeField7() {
  const [day, setDay] = useState('wed');
  const [time, setTime] = useState<string | null>('18:30');
  const closes = days.find(({ value }) => value === day)?.closes ?? '18:00';
  const isLate = (one: string) => one > closes;

  return (
    <Card className="w-full max-w-82">
      <CardHeader>
        <CardTitle>Collect a laptop</CardTitle>
        <CardDescription>Warehouse, Leeds</CardDescription>
      </CardHeader>
      <CardPanel className="flex flex-col gap-4">
        <Field>
          <FieldLabel>Day</FieldLabel>
          <Select items={days} onValueChange={(next) => setDay(next ?? day)} value={day}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectPopup>
              {days.map(({ value, label }) => (
                <SelectItem key={value} value={value}>
                  {label}
                </SelectItem>
              ))}
            </SelectPopup>
          </Select>
        </Field>
        <Field>
          <FieldLabel>Collect at</FieldLabel>
          <TimeField
            locale="en-GB"
            max="20:00"
            min="08:00"
            noteFor={(one) => (isLate(one) ? 'Closed' : undefined)}
            onValueChange={setTime}
            problemWith={(one) => (isLate(one) ? `The warehouse closes at ${closes}` : undefined)}
            value={time}
          />
        </Field>
      </CardPanel>
      <CardFooter className="justify-between">
        <CardDescription>Open 08:00 to {closes}</CardDescription>
        <Button onClick={() => setTime(closes)} variant="outline">
          Take {closes}
        </Button>
      </CardFooter>
    </Card>
  );
}
