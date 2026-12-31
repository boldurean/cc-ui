'use client';

import { useRef } from 'react';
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

const changes = [
  { part: 'Patch cable, 3 m', before: 4, after: 4.2 },
  { part: 'Fiber cable, 3 m', before: 6, after: 6.3 },
];

const euros = (amount: number) =>
  `€${amount.toLocaleString('en', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

export function AlertDialog7() {
  const keepRef = useRef<HTMLButtonElement>(null);

  return (
    <AlertDialog>
      <AlertDialogTrigger render={<Button variant="outline" />}>Leave page…</AlertDialogTrigger>
      <AlertDialogPopup className="sm:max-w-96" initialFocus={keepRef}>
        <AlertDialogHeader className="pb-4">
          <AlertDialogTitle>Save before you leave?</AlertDialogTitle>
          <AlertDialogDescription>You changed two prices from Hartmann.</AlertDialogDescription>
        </AlertDialogHeader>
        <ul className="mx-6 mb-6 rounded-lg border text-sm">
          {changes.map(({ part, before, after }) => (
            <li
              className="flex h-10 items-center gap-4 border-t px-3 tabular-nums first:border-t-0"
              key={part}
            >
              <span className="flex-1">{part}</span>
              <del className="text-muted-foreground">
                <span className="sr-only">was </span>
                {euros(before)}
              </del>
              <ins className="font-medium no-underline">
                <span className="sr-only">now </span>
                {euros(after)}
              </ins>
            </li>
          ))}
        </ul>
        <AlertDialogFooter>
          <AlertDialogClose render={<Button variant="ghost" />}>Discard changes</AlertDialogClose>
          <AlertDialogClose ref={keepRef} render={<Button variant="outline" />}>
            Keep editing
          </AlertDialogClose>
          <AlertDialogClose render={<Button />}>Save and leave</AlertDialogClose>
        </AlertDialogFooter>
      </AlertDialogPopup>
    </AlertDialog>
  );
}
