'use client';

import { InfoIcon } from 'lucide-react';
import { useId } from 'react';
import { Avatar, AvatarFallback } from '@/registry/default/ui/avatar';
import { Button } from '@/registry/default/ui/button';
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
} from '@/registry/default/ui/input-group';
import { Label } from '@/registry/default/ui/label';
import { Popover, PopoverPopup, PopoverTrigger } from '@/registry/default/ui/popover';
import {
  Select,
  SelectItem,
  SelectPopup,
  SelectTrigger,
  SelectValue,
} from '@/registry/default/ui/select';

const limits = [
  { name: 'Power limit', value: '6', unit: 'kW', help: 'Above this, the rack sends an alert' },
  {
    name: 'Highest temperature',
    value: '27',
    unit: '°C',
    help: 'Measured at the front of the rack',
  },
];

const people = {
  michael: {
    name: 'Michael Lever',
    initials: 'ML',
    color: 'bg-iris-500/12 text-iris-700 dark:bg-iris-400/16 dark:text-iris-300',
  },
  tim: {
    name: 'Tim Collins',
    initials: 'TC',
    color: 'bg-jade-500/12 text-jade-700 dark:bg-jade-400/16 dark:text-jade-300',
  },
  vasilii: {
    name: 'Vasilii Boldurean',
    initials: 'VB',
    color: 'bg-cobalt-500/12 text-cobalt-700 dark:bg-cobalt-400/16 dark:text-cobalt-300',
  },
};

type PersonId = keyof typeof people;

const options = Object.entries(people).map(([value, { name }]) => ({ label: name, value }));

const Person = ({ id }: { id: PersonId }) => {
  const { name, initials, color } = people[id];
  return (
    <span className="flex min-w-0 items-center gap-2">
      <Avatar aria-hidden="true" className="[--avatar-size:--spacing(5)]">
        <AvatarFallback className={`text-[.5rem] ${color}`}>{initials}</AvatarFallback>
      </Avatar>
      <span className="truncate">{name}</span>
    </span>
  );
};

// The help sits next to the label, not inside it, so a press on it does not move to the field.
const Help = ({ name, text }: { name: string; text: string }) => (
  <Popover>
    <PopoverTrigger
      openOnHover
      render={
        <Button
          aria-label={`Help for ${name}`}
          className="-my-1 text-muted-foreground"
          size="icon-xs"
          variant="ghost"
        />
      }
    >
      <InfoIcon aria-hidden="true" />
    </PopoverTrigger>
    <PopoverPopup side="top" tooltipStyle>
      <p>{text}</p>
    </PopoverPopup>
  </Popover>
);

const LimitField = ({ name, value, unit, help }: (typeof limits)[number]) => {
  const id = useId();
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center gap-1">
        <Label htmlFor={id}>{name}</Label>
        <Help name={name} text={help} />
      </div>
      <InputGroup>
        <InputGroupInput defaultValue={value} id={id} inputMode="decimal" />
        <InputGroupAddon align="inline-end">
          <InputGroupText>{unit}</InputGroupText>
        </InputGroupAddon>
      </InputGroup>
    </div>
  );
};

export function Label2() {
  const id = useId();

  return (
    <div className="flex w-full max-w-82 flex-col gap-5">
      {limits.map((limit) => (
        <LimitField key={limit.name} {...limit} />
      ))}
      <div className="flex flex-col gap-2">
        <Label htmlFor={id}>Who gets the alert</Label>
        <Select defaultValue="michael" items={options}>
          <SelectTrigger id={id}>
            <SelectValue>{(value: PersonId) => <Person id={value} />}</SelectValue>
          </SelectTrigger>
          <SelectPopup>
            {options.map(({ value }) => (
              <SelectItem key={value} value={value}>
                <Person id={value as PersonId} />
              </SelectItem>
            ))}
          </SelectPopup>
        </Select>
      </div>
    </div>
  );
}
