import { Button } from '@/registry/default/ui/button';
import {
  Dialog,
  DialogClose,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogPopup,
  DialogTitle,
  DialogTrigger,
} from '@/registry/default/ui/dialog';

// A dialog asks one question. Its footer answers it: a way out, then the action named in a verb.
export const ButtonDialog = () => (
  <Dialog>
    <DialogTrigger render={<Button variant="outline" />}>Move pieces…</DialogTrigger>
    <DialogPopup>
      <DialogHeader>
        <DialogTitle>Move 24 pieces to Leeds?</DialogTitle>
        <DialogDescription>
          They leave the Birmingham count as soon as you confirm.
        </DialogDescription>
      </DialogHeader>
      <DialogFooter>
        <DialogClose render={<Button variant="ghost" />}>Cancel</DialogClose>
        <DialogClose render={<Button />}>Move pieces</DialogClose>
      </DialogFooter>
    </DialogPopup>
  </Dialog>
);
