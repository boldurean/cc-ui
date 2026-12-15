'use client';

import { useId, useState } from 'react';
import { Card, CardAction, CardHeader, CardPanel, CardTitle } from '@/registry/default/ui/card';
import { Field, FieldDescription, FieldLabel } from '@/registry/default/ui/field';
import { Switch } from '@/registry/default/ui/switch';

const options = [
  { id: 'saturday', name: 'Saturday', on: '8:00 – 13:00', off: 'No vans go out' },
  { id: 'sunday', name: 'Sunday', on: '9:00 – 12:00', off: 'No vans go out' },
  { id: 'charge', name: 'Weekend charge', on: '€25 more per order', off: 'No extra cost' },
];

type OptionProps = {
  option: (typeof options)[number];
  on: boolean;
  disabled: boolean;
  onChange: (on: boolean) => void;
};

const Option = ({ option, on, disabled, onChange }: OptionProps) => (
  <Field className="flex-row items-center justify-between gap-3" disabled={disabled}>
    <div className="grid gap-1">
      <FieldLabel>{option.name}</FieldLabel>
      <FieldDescription aria-live="polite" className="data-disabled:opacity-64">
        {on ? option.on : option.off}
      </FieldDescription>
    </div>
    <Switch checked={on} onCheckedChange={onChange} />
  </Field>
);

export function Switch12() {
  const id = useId();
  const [open, setOpen] = useState(true);
  const [chosen, setChosen] = useState(['saturday', 'charge']);

  return (
    <Card className="w-full max-w-82">
      <CardHeader>
        <CardTitle id={id}>Deliver on weekends</CardTitle>
        <CardAction>
          <Switch aria-labelledby={id} checked={open} onCheckedChange={setOpen} />
        </CardAction>
      </CardHeader>
      <CardPanel>
        <div className="ms-1 grid gap-3 border-s py-1 ps-4">
          {options.map((option) => (
            <Option
              disabled={!open}
              key={option.id}
              // The choice is kept, so turning weekends back on brings it back.
              on={open && chosen.includes(option.id)}
              onChange={(on) =>
                setChosen((ids) =>
                  on ? [...ids, option.id] : ids.filter((one) => one !== option.id)
                )
              }
              option={option}
            />
          ))}
        </div>
      </CardPanel>
    </Card>
  );
}
