import { Button } from '@/registry/default/ui/button';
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

// Everyday delete is red text on a quiet button. The red fill appears once, inside the question
// that asks before the delete happens.
export const ButtonDelete = () => (
  <AlertDialog>
    <AlertDialogTrigger render={<Button variant="destructive-outline" />}>
      Delete pieces…
    </AlertDialogTrigger>
    <AlertDialogPopup>
      <AlertDialogHeader>
        <AlertDialogTitle>Delete 24 pieces?</AlertDialogTitle>
        <AlertDialogDescription>
          They leave the stock count for good. This cannot be undone.
        </AlertDialogDescription>
      </AlertDialogHeader>
      <AlertDialogFooter>
        <AlertDialogClose render={<Button variant="ghost" />}>Cancel</AlertDialogClose>
        <AlertDialogClose render={<Button variant="destructive" />}>Delete pieces</AlertDialogClose>
      </AlertDialogFooter>
    </AlertDialogPopup>
  </AlertDialog>
);
