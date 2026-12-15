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
import { Field, FieldLabel } from '@/registry/default/ui/field';
import { Input } from '@/registry/default/ui/input';

const site = 'Dublin';

// The popup leaves the page when it closes, so the typed name is empty again next time.
const DeleteSite = () => {
  const [typed, setTyped] = useState('');

  return (
    <>
      <Field className="px-6 pb-6">
        <FieldLabel>Type {site} to go on</FieldLabel>
        <Input autoComplete="off" onValueChange={setTyped} spellCheck={false} value={typed} />
      </Field>
      <AlertDialogFooter>
        <AlertDialogClose render={<Button variant="outline" />}>Keep site</AlertDialogClose>
        <AlertDialogClose
          disabled={typed.trim() !== site}
          render={<Button variant="destructive" />}
        >
          Delete site
        </AlertDialogClose>
      </AlertDialogFooter>
    </>
  );
};

export function AlertDialog8() {
  return (
    <AlertDialog>
      <AlertDialogTrigger render={<Button variant="destructive-outline" />}>
        Delete site…
      </AlertDialogTrigger>
      <AlertDialogPopup className="sm:max-w-96">
        <AlertDialogHeader className="pb-4">
          <AlertDialogTitle>Delete the {site} site?</AlertDialogTitle>
          <AlertDialogDescription>
            Its racks, stock and delivery times go away for everyone. You can’t undo this.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <DeleteSite />
      </AlertDialogPopup>
    </AlertDialog>
  );
}
