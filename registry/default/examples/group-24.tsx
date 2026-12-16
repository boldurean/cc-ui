'use client';

import { MinusIcon, PlusIcon } from 'lucide-react';
import { useId, useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Group, GroupSeparator } from '@/registry/default/ui/group';
import { Label } from '@/registry/default/ui/label';
import {
  NumberField,
  NumberFieldGroup,
  NumberFieldInput,
} from '@/registry/default/ui/number-field';

const price = 9;
const stock = 2410;

const euros = (amount: number) => `€${amount.toLocaleString('en')}`;
const packsText = (count: number) =>
  `${count.toLocaleString('en')} ${count === 1 ? 'pack' : 'packs'}`;

const CageNut = () => (
  <div className="flex h-44 items-center justify-center rounded-xl bg-muted">
    <svg
      aria-hidden="true"
      className="w-50 fill-background stroke-[1.25] stroke-foreground/48"
      viewBox="0 0 150 104"
    >
      <rect height="24" rx="3" width="10" x="36.5" y="40" />
      <rect height="24" rx="3" width="10" x="103.5" y="40" />
      <rect height="60" rx="8" width="60" x="45" y="22" />
      <rect className="fill-muted" height="40" rx="5" width="40" x="55" y="32" />
      <circle cx="75" cy="52" r="13" />
      <g className="fill-none stroke-foreground/24">
        <circle cx="75" cy="52" r="9.5" strokeDasharray="2 2" />
        <path d="M4 52h26M120 52h26" strokeDasharray="3 4" />
      </g>
    </svg>
  </div>
);

type Packs = number | null;
type StepperProps = { id: string; packs: Packs; onChange: (packs: Packs) => void };

const PacksStepper = ({ id, packs, onChange }: StepperProps) => {
  const count = packs ?? 0;

  return (
    <Group aria-label="Packs of cage nuts">
      <Button
        aria-label="Decrease packs"
        disabled={count <= 1}
        onClick={() => onChange(count - 1)}
        size="icon"
        variant="outline"
      >
        <MinusIcon aria-hidden="true" />
      </Button>
      <GroupSeparator />
      <NumberField
        className="w-13 gap-0"
        format={{ maximumFractionDigits: 0 }}
        id={id}
        locale="en"
        max={stock}
        min={1}
        onValueChange={onChange}
        onValueCommitted={(next) => onChange(next ?? 1)}
        render={<NumberFieldGroup />}
        value={packs}
      >
        <NumberFieldInput className="px-0 font-medium" />
      </NumberField>
      <GroupSeparator />
      <Button
        aria-label="Increase packs"
        disabled={count >= stock}
        onClick={() => onChange(count + 1)}
        size="icon"
        variant="outline"
      >
        <PlusIcon aria-hidden="true" />
      </Button>
    </Group>
  );
};

export function Group24() {
  const id = useId();
  const [packs, setPacks] = useState<Packs>(4);
  const [ordered, setOrdered] = useState(0);
  const count = packs ?? 0;

  return (
    <div className="@container w-full max-w-82 rounded-2xl border bg-background p-1 shadow-xs/5">
      <CageNut />
      <div className="flex flex-col gap-3.5 p-3">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="font-medium text-sm leading-5">Cage nuts, 100</p>
            <p
              aria-live="polite"
              className="whitespace-nowrap text-muted-foreground text-xs leading-4"
            >
              {ordered === 0
                ? `CN-018, ${packsText(stock)} left`
                : `${packsText(ordered)} in your order`}
            </p>
          </div>
          <p className="whitespace-nowrap text-muted-foreground text-sm">{euros(price)} a pack</p>
        </div>
        <div className="flex flex-col items-start gap-2">
          <Label htmlFor={id}>Packs</Label>
          <div className="flex w-full items-center justify-between gap-2">
            <PacksStepper id={id} onChange={setPacks} packs={packs} />
            <p aria-live="polite" className="whitespace-nowrap tabular-nums">
              <span className="text-muted-foreground text-sm @max-2xs:hidden">
                {count.toLocaleString('en')} × {euros(price)} ={' '}
              </span>
              <span className="font-semibold text-lg leading-6">{euros(count * price)}</span>
            </p>
          </div>
        </div>
        <Button className="w-full" onClick={() => setOrdered(count)}>
          {ordered === 0 ? 'Add to order' : 'Update order'}
        </Button>
      </div>
    </div>
  );
}
