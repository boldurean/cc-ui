'use client';

import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Kbd } from '@/registry/default/ui/kbd';
import { Listbox, ListboxItem, ListboxLabel, ListboxList } from '@/registry/default/ui/listbox';

const ports = [
  { port: '16', use: 'Printer, floor 2', isFree: false },
  { port: '17', use: 'Free since 3 June', isFree: true },
  { port: '18', use: 'Free since 3 June', isFree: true },
  { port: '19', use: 'Free since 9 August', isFree: true },
  { port: '20', use: 'Desk 14', isFree: false },
  { port: '21', use: 'Desk 15', isFree: false },
  { port: '22', use: 'Phone, reception', isFree: false },
  { port: '23', use: 'Free since 2 October', isFree: true },
  { port: '24', use: 'Camera, Hall 1', isFree: false },
  { port: '25', use: 'Free since 2 October', isFree: true },
  { port: '26', use: 'Free since 5 November', isFree: true },
  { port: '27', use: 'Desk 16', isFree: false },
];

const countOf = (count: number) => `${count} ${count === 1 ? 'port' : 'ports'}`;

const pickedText = (count: number, inUse: number) => {
  if (count === 0) return 'No ports picked';
  return inUse === 0 ? `${countOf(count)} picked` : `${countOf(count)} picked, ${inUse} in use`;
};

export function Listbox16() {
  const [picked, setPicked] = useState(['17', '18', '19']);
  const inUse = ports.filter(({ port, isFree }) => !isFree && picked.includes(port));

  return (
    <div className="w-full max-w-82">
      <Listbox multiple onValueChange={setPicked} value={picked}>
        <ListboxLabel className="flex-col items-start gap-1">
          Ports 16 – 27
          <span className="font-normal text-muted-foreground text-xs">
            Core switch, 48 ports, rack A4
          </span>
        </ListboxLabel>
        <ListboxList className="max-h-52">
          {ports.map(({ port, use }) => (
            <ListboxItem key={port} label={`${port} ${use}`} value={port}>
              <span className="flex gap-2">
                <span className="w-6 shrink-0 text-muted-foreground tabular-nums">{port}</span>
                {use}
              </span>
            </ListboxItem>
          ))}
        </ListboxList>
      </Listbox>
      <p className="mt-3 flex items-center gap-2 text-muted-foreground text-xs pointer-coarse:hidden">
        <Kbd>Shift</Kbd>
        and a press take all in between
      </p>
      <div className="mt-4 flex items-center justify-between gap-3">
        <p aria-live="polite" className="text-muted-foreground text-xs tabular-nums">
          {pickedText(picked.length, inUse.length)}
        </p>
        <Button className="tabular-nums" disabled={picked.length === 0}>
          {picked.length === 0 ? 'Turn off ports' : `Turn off ${countOf(picked.length)}`}
        </Button>
      </div>
    </div>
  );
}
