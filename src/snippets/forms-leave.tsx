import { type AnyFormApi, useStore } from '@tanstack/react-form';
import { useBlocker } from '@tanstack/react-router';
import {
  AlertDialog,
  AlertDialogClose,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogPopup,
  AlertDialogTitle,
} from '@/registry/default/ui/alert-dialog';
import { Button } from '@/registry/default/ui/button';

export const LeaveGuard = ({ form }: { form: AnyFormApi }) => {
  const hasChanges = useStore(form.store, ({ isDefaultValue }) => !isDefaultValue);
  const { proceed, reset, status } = useBlocker({
    enableBeforeUnload: hasChanges,
    shouldBlockFn: () => hasChanges,
    withResolver: true,
  });

  return (
    <AlertDialog onOpenChange={(open) => !open && reset?.()} open={status === 'blocked'}>
      <AlertDialogPopup>
        <AlertDialogHeader>
          <AlertDialogTitle>Leave without saving?</AlertDialogTitle>
          <AlertDialogDescription>What you changed here is gone then.</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogClose render={<Button variant="ghost" />}>Keep editing</AlertDialogClose>
          <Button onClick={proceed} variant="destructive">
            Discard and leave
          </Button>
        </AlertDialogFooter>
      </AlertDialogPopup>
    </AlertDialog>
  );
};
