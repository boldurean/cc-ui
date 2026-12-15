'use client';

import { useId } from 'react';
import { Input } from '@/registry/default/ui/input';
import { Label } from '@/registry/default/ui/label';

const Star = () => (
  <span aria-hidden="true" className="text-destructive-foreground">
    *
  </span>
);

export function Label1() {
  const id = useId();

  return (
    <div className="flex w-full max-w-82 flex-col gap-5">
      <div className="flex flex-col gap-2">
        <Label className="gap-1" htmlFor={`${id}-problem`}>
          What is broken? <Star />
        </Label>
        <Input defaultValue="Disk 3 in the backup server" id={`${id}-problem`} required />
      </div>
      <div className="flex flex-col gap-2">
        <Label className="gap-1" htmlFor={`${id}-place`}>
          Where is it? <Star />
        </Label>
        <Input defaultValue="Dublin, Hall 1, rack B4" id={`${id}-place`} required />
      </div>
      <div className="flex flex-col gap-2">
        <Label htmlFor={`${id}-phone`}>
          Phone <span className="font-normal text-muted-foreground">optional</span>
        </Label>
        <Input
          autoComplete="tel"
          id={`${id}-phone`}
          placeholder="If we have a question"
          type="tel"
        />
      </div>
      <p className="text-muted-foreground text-xs leading-4">
        <Star /> We need this to start
      </p>
    </div>
  );
}
