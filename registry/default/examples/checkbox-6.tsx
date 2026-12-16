'use client';

import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Checkbox } from '@/registry/default/ui/checkbox';
import { Collapsible, CollapsiblePanel } from '@/registry/default/ui/collapsible';
import { Fieldset, FieldsetLegend } from '@/registry/default/ui/fieldset';
import { Label } from '@/registry/default/ui/label';
import {
  NumberField,
  NumberFieldGroup,
  NumberFieldInput,
} from '@/registry/default/ui/number-field';

const euros = { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 } as const;

const settings = [
  {
    id: 'again',
    name: 'Order again on its own',
    note: 'When stock falls under its mark, we write the order and send it to the supplier.',
  },
  {
    id: 'round',
    name: 'Round up to full boxes',
    note: 'Hartmann packs patch cables 20 to a box, so an order for 25 becomes 40.',
  },
];

const cardClass =
  'rounded-xl border border-input bg-background transition-colors has-data-checked:border-primary has-data-checked:ring-1 has-data-checked:ring-primary';

const Words = ({ name, note }: { name: string; note: string }) => (
  <span className="flex flex-1 flex-col gap-0.5">
    <span className="text-sm leading-5">{name}</span>
    <span className="font-normal text-muted-foreground text-xs leading-4">{note}</span>
  </span>
);

const BigOrder = ({ onChange }: { onChange: () => void }) => {
  const [ask, setAsk] = useState(true);

  const change = (next: boolean) => {
    setAsk(next);
    onChange();
  };

  return (
    <div className={cardClass}>
      <Label className="flex items-start gap-3 p-4">
        <Words name="Ask before a big order" note="The order waits until Fergal says yes." />
        <Checkbox checked={ask} className="mt-0.5" onCheckedChange={change} />
      </Label>
      <Collapsible open={ask}>
        {/* The amount stays in the page, so it is still there after the box is ticked again. */}
        <CollapsiblePanel keepMounted>
          <div className="mx-4 flex items-center justify-between gap-3 border-t pt-3 pb-3.5">
            <Label className="font-normal text-muted-foreground" htmlFor="big-order">
              A big order is over
            </Label>
            <NumberField
              className="w-24 shrink-0"
              defaultValue={500}
              format={euros}
              id="big-order"
              locale="en"
              min={0}
              onValueChange={onChange}
              step={50}
            >
              <NumberFieldGroup>
                <NumberFieldInput className="text-end" />
              </NumberFieldGroup>
            </NumberField>
          </div>
        </CollapsiblePanel>
      </Collapsible>
    </div>
  );
};

export function Checkbox6() {
  const [saved, setSaved] = useState(false);
  const change = () => setSaved(false);

  return (
    <Fieldset className="flex w-full min-w-0 max-w-82 flex-col gap-2">
      <FieldsetLegend className="font-medium text-sm leading-5">Ordering in Dublin</FieldsetLegend>
      <BigOrder onChange={change} />
      {settings.map(({ id, name, note }) => (
        <Label className={`flex items-start gap-3 p-4 ${cardClass}`} key={id}>
          <Words name={name} note={note} />
          <Checkbox className="mt-0.5" onCheckedChange={change} />
        </Label>
      ))}
      <div className="flex items-center justify-between gap-4 pt-2">
        <p aria-live="polite" className="text-muted-foreground text-sm">
          {saved ? 'Saved' : 'Not saved yet'}
        </p>
        <Button onClick={() => setSaved(true)}>Save</Button>
      </div>
    </Fieldset>
  );
}
