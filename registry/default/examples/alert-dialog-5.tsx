'use client';

import { useState } from 'react';
import {
  AlertDialog,
  AlertDialogClose,
  AlertDialogCreateHandle,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogPopup,
  type AlertDialogPrimitive,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/registry/default/ui/alert-dialog';
import { Button } from '@/registry/default/ui/button';

const discardDialog = AlertDialogCreateHandle();

const drafts = [
  { edited: 'Today', id: 'draft-budget', name: 'Q1 budget' },
  { edited: 'Monday', id: 'draft-rota', name: 'Holiday rota' },
  { edited: 'In March', id: 'draft-move', name: 'Office move' },
];

const findDraft = (id: string | null) => drafts.find((draft) => draft.id === id);

export const AlertDialog5 = () => {
  const [open, setOpen] = useState(false);
  const [triggerId, setTriggerId] = useState<string | null>(null);
  const draft = findDraft(triggerId);

  // Keep the last trigger while the dialog closes, so its name stays during the fade.
  const handleOpenChange = (
    nextOpen: boolean,
    eventDetails: AlertDialogPrimitive.Root.ChangeEventDetails
  ) => {
    setOpen(nextOpen);
    setTriggerId((current) => eventDetails.trigger?.id ?? current);
  };

  const discardOldest = () => {
    setTriggerId('draft-move');
    setOpen(true);
  };

  return (
    <div className="flex w-72 max-w-full flex-col gap-3">
      <ul className="flex flex-col divide-y rounded-xl border">
        {drafts.map(({ edited, id, name }) => (
          <li className="flex items-center justify-between gap-2 py-1 ps-3 pe-1" key={id}>
            <span className="text-sm">
              {name} <span className="text-muted-foreground">· {edited}</span>
            </span>
            <AlertDialogTrigger
              handle={discardDialog}
              id={id}
              render={<Button aria-label={`Discard ${name}`} variant="ghost" />}
            >
              Discard…
            </AlertDialogTrigger>
          </li>
        ))}
      </ul>
      <Button className="self-center" onClick={discardOldest} size="sm" variant="outline">
        Clean up the oldest draft…
      </Button>

      <AlertDialog
        handle={discardDialog}
        onOpenChange={handleOpenChange}
        open={open}
        triggerId={triggerId}
      >
        <AlertDialogPopup>
          <AlertDialogHeader>
            <AlertDialogTitle>Discard {draft?.name}?</AlertDialogTitle>
            <AlertDialogDescription>
              The draft and its comments are removed. You can&apos;t undo this.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogClose render={<Button variant="ghost" />}>Keep draft</AlertDialogClose>
            <AlertDialogClose render={<Button variant="destructive" />}>
              Discard draft
            </AlertDialogClose>
          </AlertDialogFooter>
        </AlertDialogPopup>
      </AlertDialog>
    </div>
  );
};
