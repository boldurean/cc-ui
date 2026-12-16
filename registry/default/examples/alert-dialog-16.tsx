import { ClockIcon } from 'lucide-react';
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

export function AlertDialog16() {
  return (
    <AlertDialog>
      <AlertDialogTrigger render={<Button variant="outline" />}>
        Move 12 tickets…
      </AlertDialogTrigger>
      <AlertDialogPopup className="sm:max-w-96">
        <AlertDialogHeader>
          <AlertDialogTitle>Move 12 tickets to the trash?</AlertDialogTitle>
          {/* The date is part of the description, so screen readers say it before people answer. */}
          <AlertDialogDescription>
            All from Cork, closed more than 90 days ago.
            <span className="mt-4 flex items-center gap-2 text-foreground max-sm:justify-center">
              <ClockIcon aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />
              You can restore them until 14 January
            </span>
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogClose render={<Button variant="ghost" />}>Keep tickets</AlertDialogClose>
          <AlertDialogClose render={<Button />}>Move to the trash</AlertDialogClose>
        </AlertDialogFooter>
      </AlertDialogPopup>
    </AlertDialog>
  );
}
