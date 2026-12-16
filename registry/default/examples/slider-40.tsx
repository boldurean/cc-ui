'use client';

import { useState } from 'react';
import { Field, FieldLabel } from '@/registry/default/ui/field';
import { Slider } from '@/registry/default/ui/slider';

const levels = ['Off', 'Only outages', 'Outages and warnings', 'Everything'];
const nameOf = (level: number) => levels.at(level) ?? '';

export function Slider40() {
  const [level, setLevel] = useState(1);

  return (
    <Field className="w-64 max-w-full">
      <Slider
        getAriaValueText={(_, value) => nameOf(value)}
        largeStep={1}
        max={levels.length - 1}
        onValueChange={(value) => setLevel(Number(value))}
        value={level}
      >
        <div className="mb-2 flex items-center justify-between gap-1">
          <FieldLabel className="font-medium text-sm">Alerts</FieldLabel>
          <span aria-hidden="true" className="text-sm">
            {nameOf(level)}
          </span>
        </div>
      </Slider>
    </Field>
  );
}
