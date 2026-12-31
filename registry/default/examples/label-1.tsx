'use client';

import { useId } from 'react';
import { Input } from '@/registry/default/ui/input';
import { Label } from '@/registry/default/ui/label';

export function Label1() {
  const id = useId();

  return (
    <div className="flex w-full max-w-82 flex-col gap-5">
      <div className="flex flex-col gap-2">
        <Label htmlFor={`${id}-problem`}>Problem</Label>
        <Input defaultValue="Disk 3 in the backup server" id={`${id}-problem`} required />
      </div>
      <div className="flex flex-col gap-2">
        <Label htmlFor={`${id}-place`}>Place</Label>
        <Input defaultValue="Dublin, Hall 1, rack B4" id={`${id}-place`} required />
      </div>
      <div className="flex flex-col gap-2">
        <Label className="w-full justify-between" htmlFor={`${id}-serial`}>
          Serial number <span className="font-normal text-muted-foreground text-xs">Optional</span>
        </Label>
        <Input
          autoCapitalize="characters"
          autoComplete="off"
          autoCorrect="off"
          id={`${id}-serial`}
          placeholder="e.g. SN-204812"
          spellCheck={false}
        />
      </div>
    </div>
  );
}
