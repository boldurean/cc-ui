'use client';

import { useState } from 'react';
import { Badge } from '@/registry/default/ui/badge';
import { Button } from '@/registry/default/ui/button';
import { Listbox, ListboxItem, ListboxLabel, ListboxList } from '@/registry/default/ui/listbox';

const versions = [
  { id: '7.5.0', note: 'New since 9 December' },
  { id: '7.4.2', note: 'Fixes lost links', isBest: true },
  { id: '7.4.1', note: 'Installed now', isInstalled: true },
  { id: '7.3.6', note: 'The last one with the old menu' },
];

export function Listbox9() {
  const [version, setVersion] = useState<string | null>('7.4.2');

  return (
    <div className="w-full max-w-82">
      <Listbox onValueChange={setVersion} value={version}>
        <ListboxLabel className="flex-col items-start gap-1">
          Firmware
          <span className="font-normal text-muted-foreground text-xs">
            Core switch, 48 ports, rack A4
          </span>
        </ListboxLabel>
        <ListboxList>
          {versions.map(({ id, note, isBest, isInstalled }) => (
            <ListboxItem disabled={isInstalled} key={id} label={id} value={id}>
              <span className="flex items-center justify-between gap-3">
                <span className="min-w-0">
                  <span className="block tabular-nums">{id}</span>
                  <span className="block text-muted-foreground text-xs">{note}</span>
                </span>
                {isBest && <Badge variant="success">Recommended</Badge>}
              </span>
            </ListboxItem>
          ))}
        </ListboxList>
      </Listbox>
      <div className="mt-4 flex items-center justify-between gap-3">
        <p className="text-muted-foreground text-xs">Off for about 4 minutes</p>
        <Button className="tabular-nums" disabled={version === null}>
          {version === null ? 'Install' : `Install ${version}`}
        </Button>
      </div>
    </div>
  );
}
