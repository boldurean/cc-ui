'use client';

import { MailIcon, PhoneIcon } from 'lucide-react';
import { useState } from 'react';
import { Avatar, AvatarFallback } from '@/registry/default/ui/avatar';
import { Button } from '@/registry/default/ui/button';
import { Field, FieldLabel } from '@/registry/default/ui/field';
import { RadioGroupPrimitive, RadioPrimitive } from '@/registry/default/ui/radio-group';
import {
  Select,
  SelectItem,
  SelectPopup,
  SelectTrigger,
  SelectValue,
} from '@/registry/default/ui/select';
import {
  Sheet,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetPanel,
  SheetPopup,
  SheetTitle,
  SheetTrigger,
} from '@/registry/default/ui/sheet';

const contacts = [
  { name: 'Email', value: 'tim.collins@example.com', Icon: MailIcon },
  { name: 'Phone', value: '+353 20 915 0142', Icon: PhoneIcon },
];

const shifts = {
  early: { hours: '7:00 – 15:00', bar: 'top-1.25 h-9.5' },
  late: { hours: '10:00 – 18:00', bar: 'top-4.75 h-9.5' },
  free: { hours: 'off', bar: 'hidden' },
} as const;

type Day = { id: string; name: string; shift: keyof typeof shifts };

const tuesday: Day = { id: 'Tue', name: 'Today', shift: 'early' };

const week: Day[] = [
  { id: 'Mon', name: 'Monday', shift: 'early' },
  tuesday,
  { id: 'Wed', name: 'Wednesday', shift: 'early' },
  { id: 'Thu', name: 'Thursday', shift: 'late' },
  { id: 'Fri', name: 'Friday', shift: 'late' },
  { id: 'Sat', name: 'Saturday', shift: 'free' },
  { id: 'Sun', name: 'Sunday', shift: 'free' },
];

const rights = [
  { name: 'Server rooms', options: ['Enter alone', 'Enter with someone', 'No access'] },
  { name: 'Stock', options: ['See and change', 'See only', 'No access'] },
  { name: 'Orders', options: ['See and order', 'See only', 'No access'] },
];

const TimAvatar = ({ className }: { className: string }) => (
  <Avatar aria-hidden="true" className={className}>
    <AvatarFallback className="bg-jade-500/12 font-semibold text-jade-700 dark:bg-jade-400/16 dark:text-jade-300">
      TC
    </AvatarFallback>
  </Avatar>
);

const Contacts = () => (
  <dl className="flex flex-col gap-3">
    {contacts.map(({ name, value, Icon }) => (
      <div className="flex items-center gap-2.5" key={name}>
        <dt>
          <Icon aria-hidden="true" className="size-4 text-muted-foreground" />
          <span className="sr-only">{name}</span>
        </dt>
        <dd className="min-w-0 truncate">{value}</dd>
      </div>
    ))}
  </dl>
);

const DayShift = ({ day: { id, shift } }: { day: Day }) => (
  <RadioPrimitive.Root
    className="group flex cursor-pointer flex-col items-center gap-1.5 rounded-md outline-none ring-ring ring-offset-1 ring-offset-background focus-visible:ring-2"
    value={id}
  >
    <span className="relative h-16 w-full overflow-hidden rounded-md bg-muted group-data-checked:bg-primary/8">
      <span
        className={`absolute inset-x-0 rounded-md bg-foreground/16 transition-colors group-data-checked:bg-primary ${shifts[shift].bar}`}
      />
    </span>
    <span
      className={`text-xs leading-4 group-data-checked:font-semibold group-data-checked:text-foreground ${shift === 'free' ? 'text-muted-foreground' : ''}`}
    >
      {id}
      <span className="sr-only">, {shifts[shift].hours}</span>
    </span>
  </RadioPrimitive.Root>
);

const Week = () => {
  const [picked, setPicked] = useState(tuesday.id);
  const { name, shift } = week.find(({ id }) => id === picked) ?? tuesday;

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between gap-4">
        <p className="font-semibold">This week, 40 hours</p>
        <p aria-live="polite" className="text-right text-muted-foreground tabular-nums">
          {name} {shifts[shift].hours}
        </p>
      </div>
      <RadioGroupPrimitive
        aria-label="Shifts this week"
        className="grid grid-cols-7 gap-1.5"
        onValueChange={(id) => setPicked(String(id))}
        value={picked}
      >
        {week.map((day) => (
          <DayShift day={day} key={day.id} />
        ))}
      </RadioGroupPrimitive>
    </div>
  );
};

type RightProps = {
  right: (typeof rights)[number];
  value?: string;
  onChange: (value: string) => void;
};

const RightRow = ({ right: { name, options }, value = '', onChange }: RightProps) => (
  <Field className="flex-row items-center justify-between gap-4 border-b py-1 last:border-b-0">
    <FieldLabel className="font-normal">{name}</FieldLabel>
    <Select onValueChange={(next) => onChange(next ?? value)} value={value}>
      <SelectTrigger className="-me-2.5 w-auto min-w-0 border-transparent bg-transparent text-muted-foreground shadow-none before:hidden hover:bg-accent dark:bg-transparent dark:hover:bg-accent">
        <SelectValue />
      </SelectTrigger>
      <SelectPopup align="end" alignItemWithTrigger={false}>
        {options.map((option) => (
          <SelectItem key={option} value={option}>
            {option}
          </SelectItem>
        ))}
      </SelectPopup>
    </Select>
  </Field>
);

type Given = Record<string, string>;
type RightsProps = { given: Given; saved: boolean; onChange: (changes: Given) => void };

const Rights = ({ given, saved, onChange }: RightsProps) => (
  <div>
    <div className="flex items-center justify-between gap-4 pb-1.5">
      <p className="font-semibold">What Tim can do</p>
      <p aria-live="polite" className="text-muted-foreground">
        {saved ? 'Saved' : ''}
      </p>
    </div>
    {rights.map((right) => (
      <RightRow
        key={right.name}
        onChange={(value) => onChange({ [right.name]: value })}
        right={right}
        value={given[right.name]}
      />
    ))}
  </div>
);

export function Sheet8() {
  const [saved, setSaved] = useState(false);
  const [given, setGiven] = useState<Given>({
    'Server rooms': 'Enter alone',
    Stock: 'See and change',
    Orders: 'See only',
  });
  const change = (changes: Given) => {
    setGiven({ ...given, ...changes });
    setSaved(true);
  };

  return (
    <Sheet onOpenChange={() => setSaved(false)}>
      <SheetTrigger
        render={
          <Button
            icon={<TimAvatar className="-ms-1 [--avatar-size:--spacing(5)]" />}
            variant="outline"
          />
        }
      >
        Tim Collins
      </SheetTrigger>
      <SheetPopup>
        <SheetHeader className="flex-row items-center gap-3 pe-12">
          <TimAvatar className="[--avatar-size:--spacing(12)]" />
          <div className="flex min-w-0 flex-col gap-1.5">
            <SheetTitle>Tim Collins</SheetTitle>
            <SheetDescription>Field engineer, Dublin</SheetDescription>
          </div>
        </SheetHeader>
        <SheetPanel className="flex flex-col gap-6 text-sm leading-5">
          <Contacts />
          <Week />
          <Rights given={given} onChange={change} saved={saved} />
        </SheetPanel>
        <SheetFooter className="sm:*:flex-1">
          <Button variant="outline">See all visits</Button>
          <Button variant="outline">Message</Button>
        </SheetFooter>
      </SheetPopup>
    </Sheet>
  );
}
