'use client';

import { PackageIcon } from 'lucide-react';
import { useId, useState } from 'react';
import { Group, GroupSeparator } from '@/registry/default/ui/group';
import { Label } from '@/registry/default/ui/label';
import {
  NumberField,
  NumberFieldGroup,
  NumberFieldInput,
} from '@/registry/default/ui/number-field';
import {
  Select,
  SelectItem,
  SelectPopup,
  SelectTrigger,
  SelectValue,
} from '@/registry/default/ui/select';

const price = 4;
const inBox = 20;
const onPallet = 24;

const units = {
  cables: { label: 'Cables', one: 'cable', many: 'cables', pieces: 1 },
  boxes: { label: 'Boxes', one: 'box', many: 'boxes', pieces: inBox },
  pallets: { label: 'Pallets', one: 'pallet', many: 'pallets', pieces: inBox * onPallet },
};

type Unit = keyof typeof units;

const unitItems = Object.entries(units).map(([value, { label }]) => ({ value, label }));

const count = (amount: number, unit: Unit) =>
  `${amount.toLocaleString('en')} ${amount === 1 ? units[unit].one : units[unit].many}`;

const euros = (amount: number) =>
  `€${amount.toLocaleString('en', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

const UnitSelect = ({ unit, onPick }: { unit: Unit; onPick: (unit: Unit) => void }) => (
  <Select items={unitItems} onValueChange={(next) => onPick((next ?? unit) as Unit)} value={unit}>
    <SelectTrigger aria-label="Unit" className="w-34 min-w-0 shrink-0 @max-2xs:w-28">
      <SelectValue />
    </SelectTrigger>
    <SelectPopup alignItemWithTrigger={false}>
      {unitItems.map(({ value, label }) => (
        <SelectItem key={value} value={value}>
          {label}
        </SelectItem>
      ))}
    </SelectPopup>
  </Select>
);

const Part = () => (
  <div className="flex items-center gap-3">
    <span
      aria-hidden="true"
      className="flex size-10 shrink-0 items-center justify-center rounded-lg border bg-background text-muted-foreground"
    >
      <PackageIcon className="size-4" />
    </span>
    <div>
      <p className="font-medium text-sm leading-5">Patch cable, 3 m</p>
      <p className="text-muted-foreground text-xs leading-4">PC-204, {euros(price)} each</p>
    </div>
  </div>
);

export function Select35() {
  const id = useId();
  const [amount, setAmount] = useState<number | null>(10);
  const [unit, setUnit] = useState<Unit>('boxes');
  const cables = (amount ?? 0) * units[unit].pieces;

  return (
    <div className="@container flex w-full max-w-82 flex-col gap-5">
      <Part />
      <div className="flex flex-col items-start gap-2">
        <Label htmlFor={id}>Quantity</Label>
        <Group aria-label="Quantity and unit" className="w-full">
          <NumberField
            className="min-w-0 flex-1 gap-0"
            format={{ maximumFractionDigits: 0 }}
            id={id}
            max={999}
            min={1}
            onValueChange={setAmount}
            render={<NumberFieldGroup />}
            value={amount}
          >
            <NumberFieldInput aria-describedby={`${id}-note`} className="text-left" />
          </NumberField>
          <GroupSeparator />
          <UnitSelect onPick={setUnit} unit={unit} />
        </Group>
        <p className="text-muted-foreground text-xs leading-4" id={`${id}-note`}>
          {inBox} cables in a box
          <br />
          {onPallet} boxes on a pallet
        </p>
      </div>
      <dl aria-live="polite" className="text-sm tabular-nums leading-5">
        <div className="flex justify-between gap-4 pb-2.5">
          <dt className="text-muted-foreground">{count(amount ?? 0, unit)}</dt>
          <dd>{count(cables, 'cables')}</dd>
        </div>
        <div className="flex justify-between gap-4 border-t pt-2.5 font-semibold">
          <dt>Total</dt>
          <dd>{euros(cables * price)}</dd>
        </div>
      </dl>
    </div>
  );
}
