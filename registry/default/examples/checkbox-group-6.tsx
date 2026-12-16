'use client';

import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Checkbox } from '@/registry/default/ui/checkbox';
import { CheckboxGroup } from '@/registry/default/ui/checkbox-group';
import { Label } from '@/registry/default/ui/label';

const moments = [
  { id: 'order', name: 'An order arrives' },
  { id: 'stock', name: 'Stock runs low' },
  { id: 'license', name: 'A license ends soon' },
  { id: 'heat', name: 'A rack gets too hot' },
];

const address = 'vasilii@example.com';

const noteOf = (count: number, saved: boolean) => {
  if (count === 0) return saved ? 'Saved, you get no emails' : 'No email picked';
  return saved ? `Saved for ${address}` : `They go to ${address}`;
};

export function CheckboxGroup6() {
  const [picked, setPicked] = useState<string[]>([]);
  const [saved, setSaved] = useState(false);

  return (
    <div className="flex w-full max-w-82 flex-col gap-3">
      <p className="font-medium text-sm leading-5" id="email-when">
        Send me an email when
      </p>
      <CheckboxGroup
        aria-labelledby="email-when"
        className="gap-4"
        onValueChange={(next) => {
          setPicked(next);
          setSaved(false);
        }}
        value={picked}
      >
        {moments.map(({ id, name }) => (
          <Label className="gap-2.5 font-normal" key={id}>
            <Checkbox value={id} />
            {name}
          </Label>
        ))}
      </CheckboxGroup>
      <div className="flex items-center justify-between gap-4">
        <p aria-live="polite" className="min-w-0 text-muted-foreground text-xs leading-4">
          {noteOf(picked.length, saved)}
        </p>
        <Button onClick={() => setSaved(true)}>Save</Button>
      </div>
    </div>
  );
}
