'use client';

import { useState } from 'react';
import { Checkbox } from '@/registry/default/ui/checkbox';
import { CheckboxGroup } from '@/registry/default/ui/checkbox-group';
import { Label } from '@/registry/default/ui/label';

const equipment = [
  { id: 'cables', name: 'Cables' },
  { id: 'docks', name: 'Docks' },
  { id: 'laptops', name: 'Laptops' },
  { id: 'monitors', name: 'Monitors' },
  { id: 'phones', name: 'Phones' },
  { id: 'racks', name: 'Racks' },
  { id: 'servers', name: 'Servers' },
  { id: 'switches', name: 'Switches' },
];

export function CheckboxGroup3() {
  const [value, setValue] = useState<string[]>([]);

  return (
    <CheckboxGroup
      allValues={equipment.map(({ id }) => id)}
      aria-labelledby="equipment-caption"
      onValueChange={setValue}
      value={value}
    >
      <Label id="equipment-caption">
        <Checkbox name="equipment" parent />
        All equipment
      </Label>

      {equipment.map(({ id, name }) => (
        <Label className="ms-4" key={id}>
          <Checkbox value={id} />
          {name}
        </Label>
      ))}
    </CheckboxGroup>
  );
}
