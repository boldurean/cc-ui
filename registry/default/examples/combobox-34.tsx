'use client';

import { CalendarIcon, PackageIcon } from 'lucide-react';
import { type FormEvent, useState } from 'react';
import { Avatar, AvatarFallback } from '@/registry/default/ui/avatar';
import { Button } from '@/registry/default/ui/button';
import { Calendar } from '@/registry/default/ui/calendar';
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/registry/default/ui/card';
import {
  Combobox,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxPopup,
} from '@/registry/default/ui/combobox';
import {
  Dialog,
  DialogClose,
  DialogFooter,
  DialogHeader,
  DialogPanel,
  DialogPopup,
  DialogTitle,
  DialogTrigger,
} from '@/registry/default/ui/dialog';
import { Field, FieldLabel } from '@/registry/default/ui/field';
import { Form } from '@/registry/default/ui/form';
import { Label } from '@/registry/default/ui/label';
import { Popover, PopoverPopup, PopoverTrigger } from '@/registry/default/ui/popover';

type Person = { name: string; first: string; initials: string; color: string };
type Laptop = { tag: string; site: string; holder?: Person };

const tim: Person = {
  name: 'Tim Collins',
  first: 'Tim',
  initials: 'TC',
  color: 'bg-jade-500/12 text-jade-700 dark:bg-jade-400/16 dark:text-jade-300',
};
const anton: Person = {
  name: 'Anton Klymko',
  first: 'Anton',
  initials: 'AK',
  color: 'bg-citron-400/12 text-citron-700 dark:bg-citron-300/16 dark:text-citron-300',
};
const michael: Person = {
  name: 'Michael Lever',
  first: 'Michael',
  initials: 'ML',
  color: 'bg-iris-500/12 text-iris-700 dark:bg-iris-400/16 dark:text-iris-300',
};

const timsLaptop: Laptop = { tag: 'LT-1903', site: 'Dublin', holder: tim };

const laptops: Laptop[] = [
  timsLaptop,
  { tag: 'LT-1904', site: 'Dublin' },
  { tag: 'LT-1906', site: 'Cork', holder: anton },
  { tag: 'LT-1908', site: 'Bristol', holder: michael },
  { tag: 'LT-1911', site: 'Dublin' },
  { tag: 'LT-1915', site: 'Cork' },
];

const today = new Date(2026, 11, 15);
const dayFormat = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long' });

const Plate = ({ laptop: { site, holder } }: { laptop: Laptop }) => (
  <>
    <Avatar aria-hidden="true" className="[--avatar-size:--spacing(7)]">
      <AvatarFallback className={`text-[.625rem] ${holder?.color ?? ''}`}>
        {holder?.initials ?? <PackageIcon className="size-3.5 opacity-80" />}
      </AvatarFallback>
    </Avatar>
    <div className="min-w-0">
      <p className="font-medium text-sm leading-5">
        {holder ? `With ${holder.name}` : `In stock in ${site}`}
      </p>
      <p className="text-muted-foreground text-xs leading-4">
        {holder ? `${holder.first} gets a message` : 'The service desk gets a message'}
      </p>
    </div>
  </>
);

type LaptopFieldProps = { laptop: Laptop | null; onChange: (laptop: Laptop | null) => void };

const LaptopField = ({ laptop, onChange }: LaptopFieldProps) => (
  <Field>
    <FieldLabel>Laptop</FieldLabel>
    <Combobox
      autoHighlight
      itemToStringLabel={({ tag }: Laptop) => tag}
      items={laptops}
      onValueChange={onChange}
      value={laptop}
    >
      <ComboboxInput
        clearProps={{ 'aria-label': 'Clear the laptop' }}
        placeholder="e.g. LT-1904"
        showClear
        triggerProps={{ 'aria-label': 'Show all laptops' }}
      />
      <ComboboxPopup>
        <ComboboxEmpty>No laptops match</ComboboxEmpty>
        <ComboboxList>
          {(item: Laptop) => (
            <ComboboxItem key={item.tag} value={item}>
              <span className="flex items-baseline justify-between gap-3">
                {item.tag}
                <span className="truncate text-muted-foreground text-xs">
                  {item.holder?.name ?? 'In stock'}
                </span>
              </span>
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxPopup>
    </Combobox>
    <div
      aria-live="polite"
      className="flex h-13 w-full items-center gap-3 rounded-lg bg-muted/72 px-3"
    >
      {laptop === null ? (
        <p className="text-muted-foreground text-sm">Pick one to see who has it</p>
      ) : (
        <Plate laptop={laptop} />
      )}
    </div>
  </Field>
);

type UntilFieldProps = { day: Date; onChange: (day: Date) => void };

const UntilField = ({ day, onChange }: UntilFieldProps) => {
  const [open, setOpen] = useState(false);
  const pick = (next: Date) => {
    onChange(next);
    setOpen(false);
  };

  return (
    <div className="flex flex-col items-start gap-2">
      <Label htmlFor="until-day" id="until-day-label">
        Until
      </Label>
      <Popover onOpenChange={setOpen} open={open}>
        <PopoverTrigger
          aria-labelledby="until-day-label until-day"
          id="until-day"
          render={<Button className="w-full justify-start font-normal" variant="outline" />}
        >
          <CalendarIcon aria-hidden="true" />
          {dayFormat.format(day)} {day.getFullYear()}
        </PopoverTrigger>
        <PopoverPopup align="start" className="w-(--anchor-width) min-w-64">
          <Calendar
            autoFocus
            className="w-full [--cell-size:--spacing(8.5)]"
            classNames={{ day_button: 'mx-auto', month_grid: 'w-full' }}
            defaultMonth={day}
            disabled={{ before: today }}
            mode="single"
            onSelect={pick}
            required
            selected={day}
            today={today}
            weekStartsOn={1}
          />
        </PopoverPopup>
      </Popover>
    </div>
  );
};

export function Combobox34() {
  const [open, setOpen] = useState(false);
  const [laptop, setLaptop] = useState<Laptop | null>(timsLaptop);
  const [day, setDay] = useState(new Date(2026, 11, 18));
  const [asked, setAsked] = useState('');

  const ask = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (laptop === null) return;
    const who = laptop.holder?.name ?? 'the service desk';
    setAsked(`You asked ${who} for ${laptop.tag} until ${dayFormat.format(day)}.`);
    setOpen(false);
  };

  return (
    <Card className="@container w-full max-w-82">
      <CardHeader>
        <CardTitle>Laptops on loan</CardTitle>
        <CardDescription aria-live="polite" className="min-h-10 @max-2xs:min-h-15">
          {asked === '' ? 'You have none. Borrow one while yours is in repair.' : asked}
        </CardDescription>
      </CardHeader>
      <CardFooter className="*:flex-1">
        <Dialog onOpenChange={setOpen} open={open}>
          <DialogTrigger render={<Button variant="outline" />}>Borrow a laptop…</DialogTrigger>
          <DialogPopup className="sm:max-w-88" showCloseButton={false}>
            <DialogHeader>
              <DialogTitle>Borrow a laptop</DialogTitle>
            </DialogHeader>
            <Form className="contents" onSubmit={ask}>
              <DialogPanel className="flex flex-col gap-5">
                <LaptopField laptop={laptop} onChange={setLaptop} />
                <UntilField day={day} onChange={setDay} />
              </DialogPanel>
              <DialogFooter>
                <DialogClose render={<Button variant="ghost" />}>Cancel</DialogClose>
                <Button disabled={laptop === null} type="submit">
                  Ask for it
                </Button>
              </DialogFooter>
            </Form>
          </DialogPopup>
        </Dialog>
      </CardFooter>
    </Card>
  );
}
