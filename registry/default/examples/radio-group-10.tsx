'use client';

import { useState } from 'react';
import { Label } from '@/registry/default/ui/label';
import { Radio, RadioGroup } from '@/registry/default/ui/radio-group';

const rhythms = {
  day: { name: 'Every day', next: 'Next test on Wednesday, 16 December' },
  week: { name: 'Every week', next: 'Next test on Monday, 21 December' },
  month: { name: 'Every month', next: 'Next test on Friday, 1 January' },
  ask: { name: 'Only when I ask', next: 'No test planned' },
};

type Rhythm = keyof typeof rhythms;

export function RadioGroup10() {
  const [rhythm, setRhythm] = useState<Rhythm>('week');

  return (
    <div className="flex w-full max-w-82 flex-col gap-4">
      <p className="font-medium text-sm leading-5" id="backup-tests">
        Test the backups
      </p>
      <RadioGroup
        aria-labelledby="backup-tests"
        className="gap-4"
        onValueChange={(value) => setRhythm(value as Rhythm)}
        value={rhythm}
      >
        {Object.entries(rhythms).map(([id, { name }]) => (
          <Label className="gap-2.5 font-normal" key={id}>
            <Radio value={id} />
            {name}
          </Label>
        ))}
      </RadioGroup>
      <p aria-live="polite" className="text-muted-foreground text-xs leading-4">
        {rhythms[rhythm].next}
      </p>
    </div>
  );
}
