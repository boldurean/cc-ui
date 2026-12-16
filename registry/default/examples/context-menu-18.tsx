'use client';

import { type DayProps, defaultDateLib } from '@daypicker/react';
import { EllipsisIcon } from 'lucide-react';
import { createContext, type FormEvent, useContext, useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Calendar } from '@/registry/default/ui/calendar';
import { Card, CardFooter, CardPanel } from '@/registry/default/ui/card';
import {
  ContextMenu,
  ContextMenuGroup,
  ContextMenuGroupLabel,
  ContextMenuItem,
  ContextMenuPopup,
  ContextMenuSeparator,
  ContextMenuTrigger,
} from '@/registry/default/ui/context-menu';
import {
  Dialog,
  DialogClose,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogPanel,
  DialogPopup,
  DialogTitle,
} from '@/registry/default/ui/dialog';
import { Fieldset, FieldsetLegend } from '@/registry/default/ui/fieldset';
import { Form } from '@/registry/default/ui/form';
import { Label } from '@/registry/default/ui/label';
import { Menu, MenuPopup, MenuTrigger } from '@/registry/default/ui/menu';
import { Radio, RadioGroup } from '@/registry/default/ui/radio-group';

type Visit = { date: Date; who: string };

const today = new Date(2026, 11, 15);
const engineers = ['Tim Collins', 'Anton Klymko'];

const firstVisits: Visit[] = [
  { date: new Date(2026, 11, 8), who: 'Tim Collins' },
  { date: new Date(2026, 11, 16), who: 'Tim Collins' },
  { date: new Date(2026, 11, 21), who: 'Anton Klymko' },
  { date: new Date(2026, 11, 30), who: 'Tim Collins' },
];

const weekdayFormat = new Intl.DateTimeFormat('en-GB', { weekday: 'short' });
const dayFormat = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long' });
const nameOf = (date: Date) => `${weekdayFormat.format(date)}, ${dayFormat.format(date)}`;

const goingOn = (date: Date, visits: Visit[]) =>
  visits.filter((visit) => defaultDateLib.isSameDay(visit.date, date)).map(({ who }) => who);

type Plan = { date: Date; going: string[]; isBlocked: boolean };

const freeOf = ({ going }: Plan) => engineers.filter((name) => !going.includes(name));

const stateOf = ({ going, isBlocked }: Plan) => {
  const who = going.length > 0 ? going.join(' and ') : 'No visits';
  return isBlocked ? `${who} · Blocked` : who;
};

type ActionsProps = {
  plan: Plan;
  onAsk: () => void;
  onBlock: () => void;
  onPlan: () => void;
};

// One list for both menus: the items of a context menu are the items of a menu.
const DayActions = ({ plan, onAsk, onBlock, onPlan }: ActionsProps) => (
  <>
    <ContextMenuGroup>
      <ContextMenuGroupLabel>{nameOf(plan.date)}</ContextMenuGroupLabel>
      {!plan.isBlocked && freeOf(plan).length > 0 && (
        <ContextMenuItem onClick={onPlan}>Plan a visit…</ContextMenuItem>
      )}
      {!plan.isBlocked && <ContextMenuItem onClick={onAsk}>Show who is free</ContextMenuItem>}
    </ContextMenuGroup>
    {!plan.isBlocked && <ContextMenuSeparator />}
    <ContextMenuItem onClick={onBlock}>
      {plan.isBlocked ? 'Open the day again' : 'Block the day'}
    </ContextMenuItem>
  </>
);

// The calendar draws its own days, so their menu reaches them through a context.
const DayMenu = createContext<{
  propsOf: (date: Date) => ActionsProps;
  onOpen: (date: Date) => void;
} | null>(null);

// A past day has nothing to plan, so it keeps the menu of the browser.
const DayCell = ({ day, modifiers, children, ...props }: DayProps) => {
  const menu = useContext(DayMenu);
  if (menu === null || modifiers.disabled) return <td {...props}>{children}</td>;

  return (
    <ContextMenu onOpenChange={(open) => (open ? menu.onOpen(day.date) : undefined)}>
      <ContextMenuTrigger render={<td {...props} />}>{children}</ContextMenuTrigger>
      <ContextMenuPopup className="w-44">
        <DayActions {...menu.propsOf(day.date)} />
      </ContextMenuPopup>
    </ContextMenu>
  );
};

const dot =
  '*:after:pointer-events-none *:after:absolute *:after:start-1/2 *:after:bottom-1 *:after:size-[3px] *:after:-translate-x-1/2 *:after:rounded-full *:after:bg-foreground/40 [&[data-selected]>*]:after:bg-background';

type DaysProps = { day: Date; visits: Visit[]; blocked: Date[]; onPick: (day: Date) => void };

const Days = ({ day, visits, blocked, onPick }: DaysProps) => (
  <Calendar
    className="w-full [--cell-size:--spacing(8.5)]"
    classNames={{
      day: 'py-0.5',
      day_button: 'w-full in-data-disabled:no-underline',
      month_caption: 'ms-0 me-[calc(2*var(--cell-size))] justify-start px-2.5',
      month_grid: 'w-full',
      nav: 'justify-end',
    }}
    components={{ Day: DayCell }}
    defaultMonth={today}
    disabled={{ before: today }}
    endMonth={new Date(2027, 1)}
    mode="single"
    modifiers={{ blocked, visit: visits.map(({ date }) => date) }}
    modifiersClassNames={{
      blocked: '*:line-through not-data-selected:*:text-muted-foreground',
      visit: dot,
    }}
    onSelect={onPick}
    required
    selected={day}
    startMonth={today}
    today={today}
    weekStartsOn={1}
  />
);

// The names stay as they were when the dialog opened, so the list is still while it closes.
const PlanForm = ({ free, onPlan }: { free: string[]; onPlan: (who: string) => void }) => {
  const [names] = useState(free);
  const [who, setWho] = useState(names.at(0) ?? '');

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onPlan(who);
  };

  return (
    <Form className="contents" onSubmit={submit}>
      <DialogPanel>
        <Fieldset
          className="flex flex-col gap-3"
          render={<RadioGroup onValueChange={(value) => setWho(String(value))} value={who} />}
        >
          <FieldsetLegend className="text-sm">Who goes?</FieldsetLegend>
          {names.map((name) => (
            <Label key={name}>
              <Radio value={name} />
              {name}
            </Label>
          ))}
        </Fieldset>
      </DialogPanel>
      <DialogFooter>
        <DialogClose render={<Button variant="ghost" />}>Cancel</DialogClose>
        <Button type="submit">Plan visit</Button>
      </DialogFooter>
    </Form>
  );
};

// The same actions for people without a right click: touch, keyboard, or a trackpad.
const PickedDay = (props: ActionsProps) => (
  <CardFooter className="min-h-14 justify-between gap-4 ps-5 pe-2">
    <div>
      <p className="font-medium text-sm leading-5">{nameOf(props.plan.date)}</p>
      <p className="text-muted-foreground text-xs leading-4">{stateOf(props.plan)}</p>
    </div>
    <Menu>
      <MenuTrigger
        render={
          <Button
            aria-label={`Actions for ${nameOf(props.plan.date)}`}
            size="icon-sm"
            variant="ghost"
          />
        }
      >
        <EllipsisIcon aria-hidden="true" />
      </MenuTrigger>
      <MenuPopup align="end" className="w-44">
        <DayActions {...props} />
      </MenuPopup>
    </Menu>
  </CardFooter>
);

export function ContextMenu18() {
  const [day, setDay] = useState(new Date(2026, 11, 17));
  const [visits, setVisits] = useState(firstVisits);
  const [blocked, setBlocked] = useState<Date[]>([]);
  const [isPlanning, setIsPlanning] = useState(false);
  const [note, setNote] = useState('Right-click a day, or pick one and press ⋯');

  const planOf = (date: Date): Plan => ({
    date,
    going: goingOn(date, visits),
    isBlocked: blocked.some((other) => defaultDateLib.isSameDay(other, date)),
  });
  const ask = (plan: Plan) => {
    const free = freeOf(plan);
    setNote(free.length > 0 ? `Free that day: ${free.join(' and ')}` : 'Nobody is free that day');
  };
  const block = ({ date, isBlocked }: Plan) => {
    const others = blocked.filter((other) => !defaultDateLib.isSameDay(other, date));
    setBlocked(isBlocked ? others : [...others, date]);
    setNote(`${nameOf(date)} is ${isBlocked ? 'open again' : 'blocked'}`);
  };
  const plan = (who: string) => {
    setVisits([...visits, { date: day, who }]);
    setIsPlanning(false);
    setNote(`${who} goes on ${nameOf(day)}`);
  };
  const actionsFor = (picked: Plan): ActionsProps => ({
    plan: picked,
    onAsk: () => ask(picked),
    onBlock: () => block(picked),
    onPlan: () => setIsPlanning(true),
  });

  return (
    <div className="flex w-full max-w-82 flex-col gap-3">
      <Card className="@container">
        <CardPanel className="@max-2xs:p-2 p-3">
          <DayMenu value={{ propsOf: (date) => actionsFor(planOf(date)), onOpen: setDay }}>
            <Days blocked={blocked} day={day} onPick={setDay} visits={visits} />
          </DayMenu>
        </CardPanel>
        <PickedDay {...actionsFor(planOf(day))} />
      </Card>
      <p aria-live="polite" className="text-center text-muted-foreground text-xs max-sm:min-h-8">
        {note}
      </p>
      <Dialog onOpenChange={setIsPlanning} open={isPlanning}>
        <DialogPopup className="sm:max-w-sm" showCloseButton={false}>
          <DialogHeader>
            <DialogTitle>Plan a visit</DialogTitle>
            <DialogDescription>{nameOf(day)}</DialogDescription>
          </DialogHeader>
          <PlanForm free={freeOf(planOf(day))} onPlan={plan} />
        </DialogPopup>
      </Dialog>
    </div>
  );
}
