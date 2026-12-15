'use client';

import { useState } from 'react';
import { Checkbox } from '@/registry/default/ui/checkbox';
import { CheckboxGroup } from '@/registry/default/ui/checkbox-group';
import { Label } from '@/registry/default/ui/label';

const moments = [
  { id: 'order', name: 'An order arrives' },
  { id: 'stock', name: 'Stock runs low' },
  { id: 'license', name: 'A license ends soon' },
  { id: 'heat', name: 'A rack gets too hot' },
];

export function CheckboxGroup6() {
  const [picked, setPicked] = useState(['order', 'stock']);

  return (
    <div className="flex w-full max-w-82 flex-col gap-3">
      <p className="font-medium text-sm leading-5" id="email-when">
        Send me an email when
      </p>
      <CheckboxGroup
        aria-labelledby="email-when"
        className="gap-4"
        onValueChange={setPicked}
        value={picked}
      >
        {moments.map(({ id, name }) => (
          <Label className="gap-2.5 font-normal" key={id}>
            <Checkbox value={id} />
            {name}
          </Label>
        ))}
      </CheckboxGroup>
      <p aria-live="polite" className="text-muted-foreground text-xs leading-4">
        {picked.length === 0 ? 'You get no emails' : 'We write to vasilii@example.com'}
      </p>
    </div>
  );
}
