'use client';

import { CalendarIcon, XIcon } from 'lucide-react';
import { useRef, useState } from 'react';
import { Avatar, AvatarFallback } from '@/registry/default/ui/avatar';
import { Button } from '@/registry/default/ui/button';
import { Calendar } from '@/registry/default/ui/calendar';
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardPanel,
} from '@/registry/default/ui/card';
import { Popover, PopoverPopup, PopoverTrigger } from '@/registry/default/ui/popover';
import { Tooltip, TooltipPopup, TooltipTrigger } from '@/registry/default/ui/tooltip';

type Loan = { id: string; name: string; back: Date | undefined };

const today = new Date(2026, 11, 15);
const closed = [{ dayOfWeek: [0, 6] }, new Date(2026, 11, 25), new Date(2027, 0, 1)];

const firstLoans: Loan[] = [
  { id: 'LT-140', name: 'Laptop, 14 inch', back: new Date(2027, 0, 8) },
  { id: 'DK-040', name: 'Docking station', back: undefined },
  { id: 'SD-018', name: 'SSD, 960 GB', back: new Date(2027, 0, 22) },
];

const dayFormat = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
});

type BackFieldProps = { loan: Loan; onChange: (back: Date | undefined) => void };

const BackField = ({ loan: { id, back }, onChange }: BackFieldProps) => {
  const triggerRef = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const pick = (next: Date | undefined) => {
    onChange(next);
    setOpen(false);
  };
  // The cross goes away with the date, so the keyboard moves on to the field next to it.
  const clear = () => {
    onChange(undefined);
    triggerRef.current?.focus();
  };

  return (
    <div className="flex items-center gap-1 @max-sm:w-full">
      <Popover onOpenChange={setOpen} open={open}>
        <PopoverTrigger
          aria-labelledby={`${id}-name return-by ${id}-day`}
          id={`${id}-day`}
          ref={triggerRef}
          render={
            <Button
              className="w-44 justify-start font-normal @max-sm:w-auto @max-sm:flex-1"
              variant="outline"
            />
          }
        >
          <CalendarIcon aria-hidden="true" />
          {back ? (
            dayFormat.format(back)
          ) : (
            <span className="text-muted-foreground">Pick a date</span>
          )}
        </PopoverTrigger>
        <PopoverPopup align="end" className="w-72">
          <Calendar
            className="w-full [--cell-size:--spacing(8.5)]"
            classNames={{
              day: 'h-[calc(var(--cell-size)+--spacing(1))] py-0.5',
              day_button: 'mx-auto',
              month_grid: 'w-full',
            }}
            defaultMonth={back ?? today}
            disabled={[{ before: today }, ...closed]}
            mode="single"
            onSelect={pick}
            required
            selected={back}
            startMonth={today}
            today={today}
            weekStartsOn={1}
          />
        </PopoverPopup>
      </Popover>
      <Tooltip>
        <TooltipTrigger
          aria-labelledby={`${id}-clear ${id}-name`}
          className={back ? undefined : 'invisible'}
          onClick={clear}
          render={<Button size="icon-sm" variant="ghost" />}
        >
          <XIcon aria-hidden="true" />
          <span className="sr-only" id={`${id}-clear`}>
            Clear the date of
          </span>
        </TooltipTrigger>
        <TooltipPopup>Clear the date</TooltipPopup>
      </Tooltip>
    </div>
  );
};

export function DatePicker10() {
  const [loans, setLoans] = useState(firstLoans);
  const dated = loans.filter(({ back }) => back !== undefined).length;
  const change = (id: string, back: Date | undefined) =>
    setLoans(loans.map((loan) => (loan.id === id ? { ...loan, back } : loan)));

  return (
    <Card className="@container w-full max-w-md">
      <CardHeader className="flex items-center gap-3">
        <Avatar aria-hidden="true" className="[--avatar-size:--spacing(9)]">
          <AvatarFallback className="bg-azure-500/12 text-azure-700 dark:bg-azure-400/16 dark:text-azure-300">
            AQ
          </AvatarFallback>
        </Avatar>
        <div className="min-w-0">
          <p className="font-medium text-sm leading-5">On loan to Anthony Quane</p>
          <p className="text-muted-foreground text-xs leading-4">Service desk, Dublin</p>
        </div>
      </CardHeader>
      <CardPanel>
        <div className="flex justify-between pb-2 text-muted-foreground text-xs leading-4">
          <p>Item</p>
          <p className="w-52 @max-sm:w-auto" id="return-by">
            Return by
          </p>
        </div>
        <ul aria-label="Items on loan">
          {loans.map((loan) => (
            <li
              className="flex items-center justify-between gap-x-3 gap-y-2 border-t py-3 @max-sm:flex-wrap"
              key={loan.id}
            >
              <div className="min-w-0">
                <p className="font-medium text-sm leading-5" id={`${loan.id}-name`}>
                  {loan.name}
                </p>
                <p className="text-muted-foreground text-xs leading-4">{loan.id}</p>
              </div>
              <BackField loan={loan} onChange={(back) => change(loan.id, back)} />
            </li>
          ))}
        </ul>
        <p className="pt-1 text-muted-foreground text-xs leading-4">
          An item without a date stays until it is not needed.
        </p>
      </CardPanel>
      <CardFooter>
        <CardDescription aria-live="polite">
          {dated} of {loans.length} items have a date
        </CardDescription>
        <Button variant="outline">Save dates</Button>
      </CardFooter>
    </Card>
  );
}
