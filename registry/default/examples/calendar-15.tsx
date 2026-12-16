'use client';

import { defaultDateLib, labelDayButton } from '@daypicker/react';
import { cn } from 'cn';
import { useState } from 'react';
import { Avatar, AvatarFallback } from '@/registry/default/ui/avatar';
import { Badge } from '@/registry/default/ui/badge';
import { Button } from '@/registry/default/ui/button';
import { Calendar } from '@/registry/default/ui/calendar';
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardPanel,
  CardTitle,
} from '@/registry/default/ui/card';
import { Label } from '@/registry/default/ui/label';
import { Switch } from '@/registry/default/ui/switch';

const today = new Date(2026, 11, 15);
const renewBy = new Date(2027, 2, 15);
const endsOn = new Date(2027, 2, 31);
const daysLeft = defaultDateLib.differenceInCalendarDays(endsOn, today);

const dayFormat = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long' });

// The two days of the contract itself. They stay where they are.
const fixedDays = [
  { id: 'renew', day: renewBy, name: 'Last day to renew', swatch: 'border border-primary' },
  { id: 'ends', day: endsOn, name: 'Contract ends', swatch: 'bg-primary' },
];

const fixedLooks = {
  renew: '*:border *:border-primary *:font-medium *:text-primary',
  ends: '*:bg-primary *:font-medium *:text-primary-foreground! *:no-underline! *:opacity-100!',
};

const nameOn = (date: Date) =>
  fixedDays.find(({ day }) => defaultDateLib.isSameDay(day, date))?.name.toLowerCase();

const labelDay: typeof labelDayButton = (date, modifiers, ...rest) =>
  [labelDayButton(date, modifiers, ...rest), modifiers.selected && 'reminder', nameOn(date)]
    .filter(Boolean)
    .join(', ');

type LegendProps = { remindOn: Date; isOn: boolean; onSwitch: (isOn: boolean) => void };

const Legend = ({ remindOn, isOn, onSwitch }: LegendProps) => (
  <ul className="flex flex-col gap-4 border-t pt-4 text-sm leading-5">
    <li className="flex items-center">
      <span
        aria-hidden="true"
        className={cn('me-2.5 size-3 rounded-[.25rem] bg-primary/12', !isOn && 'opacity-48')}
      />
      <span aria-live="polite" className={cn('w-22 font-medium', !isOn && 'text-muted-foreground')}>
        {dayFormat.format(remindOn)}
      </span>
      <Label className="flex-1 justify-between font-normal text-muted-foreground text-sm leading-5">
        Remind me
        <Switch checked={isOn} onCheckedChange={onSwitch} />
      </Label>
    </li>
    {fixedDays.map(({ id, day, name, swatch }) => (
      <li className="flex items-center" key={id}>
        <span aria-hidden="true" className={cn('me-2.5 size-3 rounded-[.25rem]', swatch)} />
        <span className="w-22 font-medium">{dayFormat.format(day)}</span>
        <span className="min-w-0 flex-1 text-muted-foreground">{name}</span>
      </li>
    ))}
  </ul>
);

export function Calendar15() {
  const [remindOn, setRemindOn] = useState(new Date(2027, 2, 1));
  const [isOn, setIsOn] = useState(true);
  // Another day moves the reminder. The same day again turns it off.
  const pick = (next: Date | undefined) => {
    setRemindOn(next ?? remindOn);
    setIsOn(next !== undefined);
  };

  return (
    <Card className="@container w-full max-w-82">
      <CardHeader className="@max-2xs:px-4">
        <CardTitle>Support contract</CardTitle>
        <CardDescription>Northlink, for the core switches</CardDescription>
        <CardAction>
          <Badge variant="secondary">
            {daysLeft} days<span className="sr-only"> left</span>
          </Badge>
        </CardAction>
      </CardHeader>
      <CardPanel className="flex flex-col gap-3 @max-2xs:px-4">
        <Calendar
          className="w-full [--cell-size:--spacing(8.5)]"
          classNames={{
            day_button:
              'mx-auto w-full max-w-(--cell-size) in-data-selected:bg-primary/8 in-data-selected:font-medium in-data-selected:text-primary',
            month_grid: 'w-full',
          }}
          defaultMonth={endsOn}
          disabled={[{ before: new Date(2026, 11, 16) }, { after: new Date(2027, 2, 30) }]}
          endMonth={endsOn}
          labels={{ labelDayButton: labelDay }}
          mode="single"
          modifiers={{ renew: renewBy, ends: endsOn }}
          modifiersClassNames={fixedLooks}
          onSelect={pick}
          selected={isOn ? remindOn : undefined}
          startMonth={today}
          today={today}
          weekStartsOn={1}
        />
        <Legend isOn={isOn} onSwitch={setIsOn} remindOn={remindOn} />
      </CardPanel>
      <CardFooter>
        <CardDescription className="flex items-center gap-2">
          <Avatar aria-hidden="true" className="[--avatar-size:--spacing(6)]">
            <AvatarFallback className="bg-ember-400/12 text-[.625rem] text-ember-700 dark:bg-ember-300/16 dark:text-ember-300">
              FC
            </AvatarFallback>
          </Avatar>
          Fergal Coffey
        </CardDescription>
        <Button>Renew now</Button>
      </CardFooter>
    </Card>
  );
}
