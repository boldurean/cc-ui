'use client';

import { useId } from 'react';
import { Fieldset, FieldsetLegend } from '@/registry/default/ui/fieldset';
import { Label } from '@/registry/default/ui/label';
import { Radio, RadioGroup } from '@/registry/default/ui/radio-group';

const doors = [
  { name: 'Front door', value: 'front' },
  { name: 'Side door', value: 'side', why: 'Closed until Friday' },
  { name: 'Loading dock', value: 'dock' },
];

export function RadioGroup2() {
  const id = useId();

  return (
    <Fieldset className="flex flex-col gap-3">
      <FieldsetLegend className="font-medium text-sm">Which door</FieldsetLegend>
      <RadioGroup defaultValue="front">
        {doors.map(({ name, value, why }) => (
          <div className="flex flex-col gap-1" key={value}>
            <Label>
              <Radio
                aria-describedby={why && `${id}-${value}`}
                disabled={why !== undefined}
                value={value}
              />
              <span className={why && 'opacity-64'}>{name}</span>
            </Label>
            {why && (
              <p className="ps-6 text-muted-foreground text-xs" id={`${id}-${value}`}>
                {why}
              </p>
            )}
          </div>
        ))}
      </RadioGroup>
    </Fieldset>
  );
}
