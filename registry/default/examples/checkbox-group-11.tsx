'use client';

import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Checkbox } from '@/registry/default/ui/checkbox';
import { CheckboxGroup } from '@/registry/default/ui/checkbox-group';
import { Label } from '@/registry/default/ui/label';

const days = [
  { name: 'Monday', short: 'Mon', closed: false },
  { name: 'Tuesday', short: 'Tue', closed: false },
  { name: 'Wednesday', short: 'Wed', closed: false },
  { name: 'Thursday', short: 'Thu', closed: false },
  { name: 'Friday', short: 'Fri', closed: false },
  { name: 'Saturday', short: 'Sat', closed: false },
  { name: 'Sunday', short: 'Sun', closed: true },
];

const DayTile = ({ name, short, closed }: (typeof days)[number]) => (
  <Label className="h-17.5 flex-col justify-center gap-3 rounded-xl border border-input text-muted-foreground transition-colors has-data-checked:border-primary has-data-disabled:border-transparent has-data-disabled:bg-muted has-data-checked:text-foreground has-data-checked:ring-1 has-data-checked:ring-primary @max-sm:text-sm">
    {short}
    <Checkbox aria-label={name} disabled={closed} value={name} />
  </Label>
);

const noteOf = (count: number, saved: boolean) => {
  if (saved) return 'Saved';
  return count === 0 ? 'No days yet' : `${count} a week`;
};

export function CheckboxGroup11() {
  const [picked, setPicked] = useState(['Monday', 'Wednesday', 'Friday']);
  const [saved, setSaved] = useState(false);

  return (
    <div className="@container flex w-full max-w-md flex-col gap-2">
      <div className="flex items-center justify-between gap-4 text-sm leading-5">
        <p className="font-medium" id="delivery-days">
          Delivery days, Dublin
        </p>
        <p aria-live="polite" className="text-muted-foreground tabular-nums">
          {noteOf(picked.length, saved)}
        </p>
      </div>
      <CheckboxGroup
        aria-describedby="delivery-days-note"
        aria-labelledby="delivery-days"
        className="grid grid-cols-7 items-stretch gap-2 @max-sm:gap-1"
        onValueChange={(next) => {
          setPicked(next);
          setSaved(false);
        }}
        value={picked}
      >
        {days.map((day) => (
          <DayTile key={day.name} {...day} />
        ))}
      </CheckboxGroup>
      <div className="flex items-center justify-between gap-4">
        <p className="text-muted-foreground text-xs leading-4" id="delivery-days-note">
          The truck comes before 10:00. No trucks on Sunday.
        </p>
        <Button onClick={() => setSaved(true)}>Save</Button>
      </div>
    </div>
  );
}
