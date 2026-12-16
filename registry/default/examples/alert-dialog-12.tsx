'use client';

import { useState } from 'react';
import {
  AlertDialog,
  AlertDialogClose,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogPopup,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/registry/default/ui/alert-dialog';
import { Button } from '@/registry/default/ui/button';
import { Label } from '@/registry/default/ui/label';
import { Radio, RadioGroup } from '@/registry/default/ui/radio-group';

const reasons = {
  failed: 'Failed the test',
  damaged: 'Damaged on the way',
  missing: 'Not found in the count',
  other: 'Something else',
};

type Reason = keyof typeof reasons;

// The popup leaves the page when it closes, so every write-off starts without a reason.
const WriteOff = () => {
  const [reason, setReason] = useState<Reason | null>(null);

  return (
    <>
      <RadioGroup
        aria-label="Reason"
        className="gap-1 px-6 pb-6"
        onValueChange={(value) => setReason(value as Reason)}
        value={reason}
      >
        {Object.entries(reasons).map(([id, name]) => (
          <Label
            className="h-9.5 gap-2.5 rounded-lg border px-3 font-normal has-data-checked:border-primary has-data-checked:bg-primary/4 dark:has-data-checked:bg-primary/16"
            key={id}
          >
            <Radio value={id} />
            {name}
          </Label>
        ))}
      </RadioGroup>
      <AlertDialogFooter>
        <AlertDialogClose render={<Button variant="outline" />}>Keep them</AlertDialogClose>
        <AlertDialogClose disabled={reason === null} render={<Button variant="destructive" />}>
          Write off 4 SSDs
        </AlertDialogClose>
      </AlertDialogFooter>
    </>
  );
};

export function AlertDialog12() {
  return (
    <AlertDialog>
      <AlertDialogTrigger render={<Button variant="destructive-outline" />}>
        Write off 4 SSDs…
      </AlertDialogTrigger>
      <AlertDialogPopup className="sm:max-w-96">
        <AlertDialogHeader className="pb-4">
          <AlertDialogTitle>Why write off 4 SSDs?</AlertDialogTitle>
          <AlertDialogDescription>
            Dublin keeps 2 of its 6. The loss is €200, and the reason goes into the monthly report.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <WriteOff />
      </AlertDialogPopup>
    </AlertDialog>
  );
}
