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

export const WriteOffParts = ({ onWriteOff }: { onWriteOff: () => void }) => (
  <AlertDialog>
    <AlertDialogTrigger render={<Button variant="destructive-outline" />}>
      Write off…
    </AlertDialogTrigger>
    <AlertDialogPopup>
      <AlertDialogHeader>
        <AlertDialogTitle>Write off 12 parts?</AlertDialogTitle>
        <AlertDialogDescription>
          They leave the stock count for good. You can't undo this.
        </AlertDialogDescription>
      </AlertDialogHeader>
      <AlertDialogFooter>
        <AlertDialogClose render={<Button variant="ghost" />}>Cancel</AlertDialogClose>
        <AlertDialogClose render={<Button variant="destructive" />} onClick={onWriteOff}>
          Write off
        </AlertDialogClose>
      </AlertDialogFooter>
    </AlertDialogPopup>
  </AlertDialog>
);
