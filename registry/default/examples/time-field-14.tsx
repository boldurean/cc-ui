'use client';

import { useState } from 'react';
import { addMinutes, lengthText, minutesBetween } from '@/registry/default/lib/time';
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

type Time = string | null;

const breaks = [30, 45, 60].map((minutes) => ({ label: `${minutes} min`, value: minutes }));

type DayBarProps = { start: string; end: string; pause: number };
const DayBar = ({ start, end, pause }: DayBarProps) => {
  const half = (minutesBetween(start, end) - pause) / 2;
  return (
    <div className="flex flex-col gap-1.5">
      <div aria-hidden="true" className="flex h-3 gap-0.75 *:rounded-sm">
        <span className="bg-primary" style={{ flexGrow: half }} />
        <span className="bg-input" style={{ flexGrow: pause }} />
        <span className="bg-primary" style={{ flexGrow: half }} />
      </div>
      <p className="flex justify-between text-muted-foreground text-xs tabular-nums">
        <span>{start}</span>
        <span>{end}</span>
      </p>
    </div>
  );
};

export function TimeField14() {
  const [start, setStart] = useState<Time>('08:00');
  const [end, setEnd] = useState<Time>('17:00');
  const [pause, setPause] = useState(45);
  const isWhole = start !== null && end !== null;

  return (
    <Card className="w-full max-w-82">
      <CardHeader>
        <CardTitle>Tuesday, 15 December</CardTitle>
        <CardDescription>Anton Klymko, on site in Cork</CardDescription>
      </CardHeader>
      <CardPanel className="flex flex-col gap-4">
        <div className="grid grid-cols-3 gap-2">
          <Field>
            <FieldLabel>Start</FieldLabel>
            <TimeField locale="en-GB" onValueChange={setStart} showTrigger={false} value={start} />
          </Field>
          <Field>
            <FieldLabel>Break</FieldLabel>
            <Select items={breaks} onValueChange={(next) => setPause(next ?? pause)} value={pause}>
              <SelectTrigger className="min-w-0">
                <SelectValue />
              </SelectTrigger>
              <SelectPopup>
                {breaks.map(({ label, value }) => (
                  <SelectItem key={value} value={value}>
                    {label}
                  </SelectItem>
                ))}
              </SelectPopup>
            </Select>
          </Field>
          <Field>
            <FieldLabel>End</FieldLabel>
            <TimeField
              locale="en-GB"
              min={start ? addMinutes(start, 120) : undefined}
              onValueChange={setEnd}
              showTrigger={false}
              value={end}
            />
          </Field>
        </div>
        {isWhole && <DayBar end={end} pause={pause} start={start} />}
      </CardPanel>
      <CardFooter className="justify-between">
        <CardDescription aria-live="polite">
          {isWhole ? lengthText(minutesBetween(start, end) - pause) : 'Start and end are needed'}
        </CardDescription>
        <Button disabled={!isWhole} focusableWhenDisabled variant="outline">
          Send hours
        </Button>
      </CardFooter>
    </Card>
  );
}
