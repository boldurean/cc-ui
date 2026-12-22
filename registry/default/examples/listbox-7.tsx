'use client';

import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Listbox, ListboxItem, ListboxLabel, ListboxList } from '@/registry/default/ui/listbox';

const slots = [
  { time: '8:00 – 9:00', isTaken: true },
  { time: '9:00 – 10:00', isTaken: false },
  { time: '10:00 – 11:00', isTaken: true },
  { time: '11:00 – 12:00', isTaken: false },
  { time: '13:00 – 14:00', isTaken: false },
  { time: '14:00 – 15:00', isTaken: true },
  { time: '15:00 – 16:00', isTaken: false },
];

export function Listbox7() {
  const [slot, setSlot] = useState<string | null>('11:00 – 12:00');

  return (
    <div className="w-full max-w-82">
      <Listbox onValueChange={setSlot} value={slot}>
        <ListboxLabel className="flex-col items-start gap-1">
          Thursday 17 December
          <span className="font-normal text-muted-foreground text-xs">
            Delivery to 8 Dock Road, Dublin
          </span>
        </ListboxLabel>
        <ListboxList>
          {slots.map(({ time, isTaken }) => (
            <ListboxItem disabled={isTaken} key={time} label={time} value={time}>
              <span className="flex items-baseline justify-between gap-3 tabular-nums">
                {time}
                {isTaken && <span className="text-muted-foreground text-xs">Taken</span>}
              </span>
            </ListboxItem>
          ))}
        </ListboxList>
      </Listbox>
      <Button className="mt-4 w-full tabular-nums" disabled={slot === null}>
        {slot === null ? 'Book a time' : `Book ${slot}`}
      </Button>
    </div>
  );
}
