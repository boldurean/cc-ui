'use client';

import { useState } from 'react';
import { Field, FieldDescription, FieldLabel } from '@/registry/default/ui/field';
import {
  Select,
  SelectItem,
  SelectPopup,
  SelectTrigger,
  SelectValue,
} from '@/registry/default/ui/select';

const sites = [
  { value: 'dublin', label: 'Dublin', dock: 'Dock free until 14:00', open: true },
  { value: 'leeds', label: 'Leeds', dock: 'Dock free from 15:00', open: true },
  { value: 'bristol', label: 'Bristol', dock: 'Dock free all day', open: true },
  { value: 'cork', label: 'Cork', dock: 'Closed today', open: false },
];

export function Field24() {
  const [site, setSite] = useState('dublin');

  return (
    <Field className="w-full max-w-82">
      <FieldLabel>Ship to</FieldLabel>
      <Select items={sites} onValueChange={(next) => setSite(next ?? site)} value={site}>
        <SelectTrigger>
          <SelectValue />
        </SelectTrigger>
        <SelectPopup alignItemWithTrigger={false}>
          {sites.map(({ value, label, dock, open }) => (
            <SelectItem disabled={!open} key={value} label={label} value={value}>
              <span className="flex items-baseline justify-between gap-3">
                {label}
                <span className="text-muted-foreground text-xs tabular-nums">{dock}</span>
              </span>
            </SelectItem>
          ))}
        </SelectPopup>
      </Select>
      <FieldDescription aria-live="polite" className="tabular-nums">
        {sites.find(({ value }) => value === site)?.dock}
      </FieldDescription>
    </Field>
  );
}
