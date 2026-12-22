'use client';

import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Listbox, ListboxItem, ListboxLabel, ListboxList } from '@/registry/default/ui/listbox';

const backups = [
  { day: '15 December', size: 418 },
  { day: '14 December', size: 417 },
  { day: '13 December', size: 415 },
  { day: '12 December', size: 415 },
  { day: '11 December', size: 414 },
  { day: '4 December', size: 409 },
  { day: '27 November', size: 396 },
];

export function Listbox8() {
  const [day, setDay] = useState<string | null>('14 December');

  return (
    <div className="w-full max-w-82">
      <Listbox onValueChange={setDay} value={day}>
        <ListboxLabel className="flex-col items-start gap-1">
          Backups of files-01
          <span className="font-normal text-muted-foreground text-xs">File server, Cork</span>
        </ListboxLabel>
        <ListboxList>
          {backups.map(({ day: value, size }) => (
            <ListboxItem key={value} label={value} value={value}>
              <span className="flex items-baseline justify-between gap-3 tabular-nums">
                {value}, 2:00
                <span className="shrink-0 text-muted-foreground text-xs">{size} GB</span>
              </span>
            </ListboxItem>
          ))}
        </ListboxList>
      </Listbox>
      <div className="mt-4 flex items-center justify-between gap-3">
        <p className="text-muted-foreground text-xs">Files saved later than this will be lost.</p>
        <Button disabled={day === null}>Restore</Button>
      </div>
    </div>
  );
}
