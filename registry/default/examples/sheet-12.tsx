'use client';

import {
  ArchiveIcon,
  ChevronRightIcon,
  MailIcon,
  PackageIcon,
  PlusIcon,
  RefreshCwIcon,
} from 'lucide-react';
import { type ReactNode, useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Field, FieldLabel } from '@/registry/default/ui/field';
import { Menu, MenuCheckboxItem, MenuPopup, MenuTrigger } from '@/registry/default/ui/menu';
import { Meter, MeterIndicator, MeterTrack } from '@/registry/default/ui/meter';
import {
  NumberField,
  NumberFieldDecrement,
  NumberFieldGroup,
  NumberFieldIncrement,
  NumberFieldInput,
} from '@/registry/default/ui/number-field';
import {
  Select,
  SelectItem,
  SelectPopup,
  SelectTrigger,
  SelectValue,
} from '@/registry/default/ui/select';
import {
  Sheet,
  SheetClose,
  SheetFooter,
  SheetHeader,
  SheetPanel,
  SheetPopup,
  SheetTitle,
  SheetTrigger,
} from '@/registry/default/ui/sheet';

type SupplierName = 'Hartmann' | 'Northlink';
type Part = { name: string; step: number; order: number; price: number; from: SupplierName };
type PartId = 'patch' | 'fiber' | 'ssd';

const parts: Record<PartId, Part> = {
  patch: { name: 'Patch cable, 3 m', step: 10, order: 240, price: 4, from: 'Hartmann' },
  fiber: { name: 'Fiber cable, 3 m', step: 5, order: 60, price: 6, from: 'Hartmann' },
  ssd: { name: 'SSD, 960 GB', step: 1, order: 20, price: 50, from: 'Northlink' },
};

const places = { dublin: 'Dublin', cork: 'Cork' };
const arrival: Record<SupplierName, string> = {
  Hartmann: 'Three days to get here',
  Northlink: 'Two days to get here',
};

const stock = {
  patch: {
    dublin: { now: 340, weekly: 35, room: 500, limit: 200 },
    cork: { now: 180, weekly: 15, room: 250, limit: 90 },
  },
  fiber: {
    dublin: { now: 96, weekly: 8, room: 160, limit: 40 },
    cork: { now: 60, weekly: 5, room: 100, limit: 30 },
  },
  ssd: {
    dublin: { now: 18, weekly: 2, room: 40, limit: 8 },
    cork: { now: 12, weekly: 1, room: 20, limit: 5 },
  },
};

const extraSteps = [
  { id: 'tim', name: 'Tell Tim Collins', note: 'By email, when the parts arrive', icon: MailIcon },
  { id: 'shelf', name: 'Keep the shelf free', note: 'Until the parts are in', icon: ArchiveIcon },
];

type PlaceId = keyof typeof places;
type Rule = { part: PartId; place: PlaceId; limit: number; extras: string[] };

const firstRule: Rule = { part: 'patch', place: 'dublin', limit: 200, extras: [] };
const partNames = Object.fromEntries(Object.entries(parts).map(([id, { name }]) => [id, name]));
const dayAndMonth = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric',
  month: 'long',
  timeZone: 'UTC',
});

// Counted from today, Tuesday 15 December 2026.
const whenUnder = ({ part, place, limit }: Rule) => {
  const { now, weekly } = stock[part][place];
  const days = Math.round(((now - limit) / weekly) * 7);
  return days > 0
    ? `Around ${dayAndMonth.format(Date.UTC(2026, 11, 15 + days))}`
    : 'Orders right away';
};

type FormProps = { rule: Rule; onChange: (rule: Rule) => void };

const ruleFieldClassName =
  'grid w-full grid-cols-[5.25rem_minmax(0,1fr)] items-center gap-0 max-[22.5rem]:grid-cols-1 max-[22.5rem]:gap-1';

type ChoiceProps<Id extends string> = {
  label: ReactNode;
  items: Record<string, string>;
  value: Id;
  onChange: (id: Id) => void;
};

const Choice = <Id extends string>({ label, items, value, onChange }: ChoiceProps<Id>) => (
  <Field className={ruleFieldClassName}>
    {label}
    <Select items={items} onValueChange={(next) => onChange(next ?? value)} value={value}>
      <SelectTrigger className="min-w-0">
        <SelectValue />
      </SelectTrigger>
      <SelectPopup>
        {Object.entries(items).map(([id, name]) => (
          <SelectItem key={id} value={id}>
            {name}
          </SelectItem>
        ))}
      </SelectPopup>
    </Select>
  </Field>
);

const LimitField = ({ rule, onChange }: FormProps) => {
  const { step } = parts[rule.part];

  return (
    <Field className={ruleFieldClassName}>
      <FieldLabel className="font-normal text-muted-foreground">falls under</FieldLabel>
      <NumberField
        max={stock[rule.part][rule.place].room}
        min={step}
        onValueChange={(limit) => onChange({ ...rule, limit: limit ?? rule.limit })}
        step={step}
        value={rule.limit}
      >
        <NumberFieldGroup>
          <NumberFieldDecrement />
          <NumberFieldInput className="font-semibold" />
          <NumberFieldIncrement />
        </NumberFieldGroup>
      </NumberField>
    </Field>
  );
};

const StockLine = ({ rule }: { rule: Rule }) => {
  const { now, weekly, room } = stock[rule.part][rule.place];

  return (
    <div className="mt-2 flex flex-col gap-2">
      <Meter
        aria-label="In stock"
        className="relative"
        getAriaValueText={() => `${now} pieces`}
        max={room}
        value={now}
      >
        <MeterTrack className="h-1.5 rounded-full bg-foreground/10">
          <MeterIndicator className="bg-foreground/48" />
        </MeterTrack>
        <span
          aria-hidden="true"
          className="absolute top-1/2 h-3.5 w-0.75 -translate-1/2 rounded-full bg-foreground transition-[left]"
          style={{ left: `${(rule.limit / room) * 100}%` }}
        />
      </Meter>
      <p className="flex flex-wrap justify-between gap-x-3 text-muted-foreground text-xs tabular-nums">
        <span>
          {now} now, {weekly} a week go out
        </span>
        <span aria-live="polite">{whenUnder(rule)}</span>
      </p>
    </div>
  );
};

const When = ({ rule, onChange }: FormProps) => {
  const move = (part: PartId, place: PlaceId) =>
    onChange({ ...rule, part, place, limit: stock[part][place].limit });

  return (
    <div className="flex flex-col gap-2 rounded-xl bg-muted p-4">
      <Choice
        items={partNames}
        label={
          <FieldLabel>
            When <span className="sr-only">this part</span>
          </FieldLabel>
        }
        onChange={(part) => move(part, rule.place)}
        value={rule.part}
      />
      <Choice
        items={places}
        label={
          <FieldLabel className="font-normal text-muted-foreground">
            in <span className="sr-only">this place</span>
          </FieldLabel>
        }
        onChange={(place) => move(rule.part, place)}
        value={rule.place}
      />
      <LimitField onChange={onChange} rule={rule} />
      <StockLine rule={rule} />
    </div>
  );
};

type StepProps = { icon: typeof MailIcon; name: string; note: string; cost?: string };

const Step = ({ icon: Icon, name, note, cost }: StepProps) => (
  <li className="flex items-center gap-3 border-b py-2">
    <Icon aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />
    <div className="min-w-0 flex-1">
      <p className="font-medium text-sm leading-5">{name}</p>
      <p className="text-muted-foreground text-xs leading-4">{note}</p>
    </div>
    <p className="text-muted-foreground text-sm tabular-nums">{cost}</p>
  </li>
);

const Then = ({ rule, onChange }: FormProps) => {
  const { order, price, from } = parts[rule.part];
  const toggle = (id: string, picked: boolean) =>
    onChange({
      ...rule,
      extras: picked ? [...rule.extras, id] : rule.extras.filter((extra) => extra !== id),
    });

  return (
    <div className="rounded-xl bg-muted px-4 pt-3 pb-2">
      <p className="font-medium text-sm">Then</p>
      <ul aria-live="polite">
        <Step
          cost={`€${(order * price).toLocaleString('en')}`}
          icon={PackageIcon}
          name={`Order ${order} from ${from}`}
          note={arrival[from]}
        />
        <Step icon={MailIcon} name="Tell Fergal Coffey" note="By email, with time to stop it" />
        {extraSteps
          .filter(({ id }) => rule.extras.includes(id))
          .map(({ id, ...step }) => (
            <Step key={id} {...step} />
          ))}
      </ul>
      <Menu>
        <MenuTrigger render={<Button className="-ms-3 mt-1" variant="ghost" />}>
          <PlusIcon aria-hidden="true" className="me-1" />
          Add a step
        </MenuTrigger>
        <MenuPopup align="start">
          {extraSteps.map(({ id, name }) => (
            <MenuCheckboxItem
              checked={rule.extras.includes(id)}
              key={id}
              onCheckedChange={(picked) => toggle(id, picked)}
            >
              {name}
            </MenuCheckboxItem>
          ))}
        </MenuPopup>
      </Menu>
    </div>
  );
};

type EditorProps = FormProps & { onCancel: () => void; onSave: () => void };

const RuleEditor = ({ rule, onChange, onCancel, onSave }: EditorProps) => (
  <>
    <SheetPanel>
      <When onChange={onChange} rule={rule} />
      <div aria-hidden="true" className="ms-8 h-4 w-px bg-border" />
      <Then onChange={onChange} rule={rule} />
    </SheetPanel>
    <SheetFooter className="sm:*:flex-1">
      <SheetClose onClick={onCancel} render={<Button variant="outline" />}>
        Cancel
      </SheetClose>
      <SheetClose onClick={onSave} render={<Button />}>
        Save rule
      </SheetClose>
    </SheetFooter>
  </>
);

export function Sheet12() {
  const [rule, setRule] = useState(firstRule);
  // The draft lives outside the popup, so only Cancel forgets it.
  const [draft, setDraft] = useState(rule);

  return (
    <Sheet>
      <SheetTrigger className="flex w-full max-w-82 cursor-pointer items-center gap-3 rounded-xl border bg-background p-3 text-start shadow-xs/5 outline-none transition-colors hover:bg-muted/72 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 focus-visible:ring-offset-background">
        <RefreshCwIcon aria-hidden="true" className="mx-1 size-4.5 text-muted-foreground" />
        <span className="flex min-w-0 flex-1 flex-col">
          <span className="font-medium text-sm leading-5">Never run out</span>
          <span className="text-muted-foreground text-xs leading-4">
            {parts[rule.part].name} in {places[rule.place]}, under {rule.limit}
          </span>
        </span>
        <ChevronRightIcon aria-hidden="true" className="size-4 text-muted-foreground" />
      </SheetTrigger>
      <SheetPopup>
        <SheetHeader>
          <SheetTitle>Never run out</SheetTitle>
        </SheetHeader>
        <RuleEditor
          onCancel={() => setDraft(rule)}
          onChange={setDraft}
          onSave={() => setRule(draft)}
          rule={draft}
        />
      </SheetPopup>
    </Sheet>
  );
}
