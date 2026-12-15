'use client';

import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Checkbox } from '@/registry/default/ui/checkbox';
import { Label } from '@/registry/default/ui/label';

export function Checkbox8() {
  const [keep, setKeep] = useState(true);

  return (
    <div className="flex w-full max-w-82 flex-col gap-4">
      <div className="flex flex-col gap-1">
        <Label className="gap-2.5">
          <Checkbox aria-describedby="signed-in-until" checked={keep} onCheckedChange={setKeep} />
          Keep me signed in for a week
        </Label>
        <p
          aria-live="polite"
          className="ps-7 text-muted-foreground text-xs leading-4 sm:ps-6.5"
          id="signed-in-until"
        >
          {keep ? 'On this laptop until Tuesday, 22 December' : 'Only until you close the browser'}
        </p>
      </div>
      <Button className="w-full">Sign in</Button>
      <Button className="self-center text-muted-foreground" size="sm" variant="link">
        Forgot your password?
      </Button>
    </div>
  );
}
