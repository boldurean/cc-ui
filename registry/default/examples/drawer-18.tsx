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
} from '@/registry/default/ui/alert-dialog';
import { Button } from '@/registry/default/ui/button';
import {
  Drawer,
  DrawerClose,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerPanel,
  DrawerPopup,
  DrawerTitle,
  DrawerTrigger,
} from '@/registry/default/ui/drawer';
import { FieldCard } from '@/registry/default/ui/field';
import { Form } from '@/registry/default/ui/form';
import { Textarea } from '@/registry/default/ui/textarea';

export const Drawer18 = () => {
  const [open, setOpen] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [note, setNote] = useState('');
  const hasDraft = note.trim().length > 0;

  // With a draft, a swipe, Escape or a tap outside asks first instead of closing.
  const handleOpenChange = (nextOpen: boolean) => {
    setOpen(nextOpen || hasDraft);
    setConfirmOpen(!nextOpen && hasDraft);
  };

  const close = () => {
    setNote('');
    setConfirmOpen(false);
    setOpen(false);
  };

  return (
    <Drawer onOpenChange={handleOpenChange} open={open}>
      <DrawerTrigger render={<Button variant="outline" />}>Add a note…</DrawerTrigger>
      <DrawerPopup showBar>
        <DrawerHeader>
          <DrawerTitle>Note for order 4821</DrawerTitle>
          <DrawerDescription>Type something, then swipe the drawer down.</DrawerDescription>
        </DrawerHeader>
        <Form
          className="contents"
          onSubmit={(event) => {
            event.preventDefault();
            close();
          }}
        >
          <DrawerPanel>
            <FieldCard>
              <Textarea
                aria-label="Note"
                onChange={(event) => setNote(event.target.value)}
                value={note}
              />
            </FieldCard>
          </DrawerPanel>
          <DrawerFooter>
            <DrawerClose render={<Button variant="ghost" />}>Cancel</DrawerClose>
            <Button type="submit">Save note</Button>
          </DrawerFooter>
        </Form>
      </DrawerPopup>

      <AlertDialog onOpenChange={setConfirmOpen} open={confirmOpen}>
        <AlertDialogPopup>
          <AlertDialogHeader>
            <AlertDialogTitle>Discard the note?</AlertDialogTitle>
            <AlertDialogDescription>What you typed is lost.</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogClose render={<Button variant="ghost" />}>Keep writing</AlertDialogClose>
            <Button onClick={close} variant="destructive">
              Discard
            </Button>
          </AlertDialogFooter>
        </AlertDialogPopup>
      </AlertDialog>
    </Drawer>
  );
};
