'use client';

import { useState } from 'react';
import { lengthText, minutesBetween } from '@/registry/default/lib/time';
import {
  Card,
  CardAction,
  CardDescription,
  CardHeader,
  CardPanel,
  CardTitle,
} from '@/registry/default/ui/card';
import { Field, FieldDescription, FieldLabel } from '@/registry/default/ui/field';
import { Switch } from '@/registry/default/ui/switch';
import { TimeField } from '@/registry/default/ui/time-field';

type Time = string | null;

const sentenceFor = (from: Time, until: Time) =>
  from && until
    ? `${lengthText(minutesBetween(from, until))} without messages. A server that stops still wakes you.`
    : 'Set both times to switch the messages off.';

export function TimeField11() {
  const [isOn, setIsOn] = useState(true);
  const [from, setFrom] = useState<Time>('22:00');
  const [until, setUntil] = useState<Time>('07:00');

  return (
    <Card className="w-full max-w-82">
      <CardHeader>
        <CardTitle>Quiet hours</CardTitle>
        <CardAction>
          <Switch aria-label="Quiet hours" checked={isOn} onCheckedChange={setIsOn} />
        </CardAction>
      </CardHeader>
      <CardPanel className="flex flex-col gap-4">
        <div className="flex items-start gap-3">
          <Field className="min-w-0 flex-1" disabled={!isOn}>
            <FieldLabel>From</FieldLabel>
            <TimeField disabled={!isOn} locale="en-GB" onValueChange={setFrom} value={from} />
          </Field>
          <Field className="min-w-0 flex-1" disabled={!isOn}>
            <FieldLabel>Until</FieldLabel>
            <TimeField disabled={!isOn} locale="en-GB" onValueChange={setUntil} value={until} />
            {from && until && until <= from && <FieldDescription>The next day</FieldDescription>}
          </Field>
        </div>
        <CardDescription aria-live="polite">
          {isOn ? sentenceFor(from, until) : 'Messages come at any time.'}
        </CardDescription>
      </CardPanel>
    </Card>
  );
}
