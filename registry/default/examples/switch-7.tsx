'use client';

import { useState } from 'react';
import { Field, FieldDescription, FieldLabel } from '@/registry/default/ui/field';
import { Switch } from '@/registry/default/ui/switch';

export function Switch7() {
  const [automatic, setAutomatic] = useState(true);

  return (
    <Field className="w-full max-w-82 flex-row justify-between gap-8">
      <div className="grid gap-1.5">
        <FieldLabel>Order again on its own</FieldLabel>
        <FieldDescription aria-live="polite" className="text-sm">
          {automatic
            ? 'When stock runs low we write the order, and you approve it.'
            : 'When stock runs low we tell you, and you write the order.'}
        </FieldDescription>
      </div>
      <Switch checked={automatic} onCheckedChange={setAutomatic} />
    </Field>
  );
}
