'use client';

import { type FormEvent, useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import {
  Dialog,
  DialogClose,
  DialogFooter,
  DialogHeader,
  DialogPanel,
  DialogPopup,
  DialogTitle,
} from '@/registry/default/ui/dialog';
import { Field, FieldLabel } from '@/registry/default/ui/field';
import { Form } from '@/registry/default/ui/form';
import { Input } from '@/registry/default/ui/input';
import { Menu, MenuItem, MenuPopup, MenuSeparator, MenuTrigger } from '@/registry/default/ui/menu';

export function Dialog2() {
  const [dialogOpen, setDialogOpen] = useState(false);

  const rename = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setDialogOpen(false);
  };

  return (
    <>
      <Menu>
        <MenuTrigger render={<Button variant="outline" />}>Draft actions</MenuTrigger>
        <MenuPopup align="start">
          <MenuItem onClick={() => setDialogOpen(true)}>Rename draft…</MenuItem>
          <MenuItem>Duplicate</MenuItem>
          <MenuSeparator />
          <MenuItem variant="destructive">Delete</MenuItem>
        </MenuPopup>
      </Menu>
      <Dialog onOpenChange={setDialogOpen} open={dialogOpen}>
        <DialogPopup className="sm:max-w-sm" showCloseButton={false}>
          <DialogHeader>
            <DialogTitle>Rename draft</DialogTitle>
          </DialogHeader>
          <Form className="contents" onSubmit={rename}>
            <DialogPanel>
              <Field>
                <FieldLabel>Name</FieldLabel>
                <Input defaultValue="Cables for rack A4" type="text" />
              </Field>
            </DialogPanel>
            <DialogFooter>
              <DialogClose render={<Button variant="ghost" />}>Cancel</DialogClose>
              <Button type="submit">Rename</Button>
            </DialogFooter>
          </Form>
        </DialogPopup>
      </Dialog>
    </>
  );
}
