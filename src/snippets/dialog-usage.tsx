import type { ReactNode } from 'react';
import { Button } from '@/registry/default/ui/button';
import {
  Dialog,
  DialogClose,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogPanel,
  DialogPopup,
  DialogTitle,
  DialogTrigger,
} from '@/registry/default/ui/dialog';

type RenameOrderProps = { children: ReactNode; onRename: () => void };

export const RenameOrder = ({ children, onRename }: RenameOrderProps) => (
  <Dialog>
    <DialogTrigger render={<Button variant="outline" />}>Rename…</DialogTrigger>
    <DialogPopup>
      <DialogHeader>
        <DialogTitle>Rename order</DialogTitle>
        <DialogDescription>
          The new name shows in every list that holds this order.
        </DialogDescription>
      </DialogHeader>
      <DialogPanel>{children}</DialogPanel>
      <DialogFooter>
        <DialogClose render={<Button variant="ghost" />}>Cancel</DialogClose>
        <DialogClose render={<Button />} onClick={onRename}>
          Rename
        </DialogClose>
      </DialogFooter>
    </DialogPopup>
  </Dialog>
);
