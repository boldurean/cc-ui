'use client';

import {
  AlertDialog,
  AlertDialogClose,
  AlertDialogCreateHandle,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogPopup,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/registry/default/ui/alert-dialog';
import { Button } from '@/registry/default/ui/button';

// The handle links a trigger to an alert dialog that lives elsewhere in the tree.
const signOutDialog = AlertDialogCreateHandle();

export const AlertDialog4 = () => (
  <>
    <AlertDialogTrigger handle={signOutDialog} render={<Button variant="outline" />}>
      Sign out everywhere…
    </AlertDialogTrigger>

    <AlertDialog handle={signOutDialog}>
      <AlertDialogPopup>
        <AlertDialogHeader>
          <AlertDialogTitle>Sign out on every device?</AlertDialogTitle>
          <AlertDialogDescription>
            Your phone and other computers ask for your password the next time you open the app.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogClose render={<Button variant="ghost" />}>Cancel</AlertDialogClose>
          <AlertDialogClose render={<Button />}>Sign out everywhere</AlertDialogClose>
        </AlertDialogFooter>
      </AlertDialogPopup>
    </AlertDialog>
  </>
);
