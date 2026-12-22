'use client';

import { DownloadIcon } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Listbox, ListboxItem, ListboxLabel, ListboxList } from '@/registry/default/ui/listbox';

const files = [
  { name: 'backup-dublin.log', size: 48 },
  { name: 'backup-cork.log', size: 31 },
  { name: 'switch-rack-a4.log', size: 12 },
  { name: 'switch-rack-a5.log', size: 9 },
  { name: 'mail-gateway.log', size: 76 },
  { name: 'vpn.log', size: 23 },
];

const countOf = (count: number) => (count === 1 ? '1 file' : `${count} files`);

export function Listbox3() {
  const [picked, setPicked] = useState(['backup-dublin.log']);
  const size = files
    .filter(({ name }) => picked.includes(name))
    .reduce((sum, file) => sum + file.size, 0);

  return (
    <div className="w-full">
      <Listbox activateOnFocus multiple="opt-in" onValueChange={setPicked} value={picked}>
        <ListboxLabel>Logs of today</ListboxLabel>
        <ListboxList>
          {files.map(({ name, size: megabytes }) => (
            <ListboxItem key={name} label={name} value={name}>
              <span className="flex items-baseline justify-between gap-3">
                <span className="truncate">{name}</span>
                <span className="shrink-0 text-muted-foreground text-xs tabular-nums">
                  {megabytes} MB
                </span>
              </span>
            </ListboxItem>
          ))}
        </ListboxList>
      </Listbox>
      <div className="mt-3 flex items-center justify-between gap-3">
        <p aria-live="polite" className="text-muted-foreground text-xs tabular-nums">
          {countOf(picked.length)}, {size} MB
        </p>
        <Button disabled={picked.length === 0} size="sm" variant="outline">
          <DownloadIcon aria-hidden="true" />
          Download
        </Button>
      </div>
    </div>
  );
}
