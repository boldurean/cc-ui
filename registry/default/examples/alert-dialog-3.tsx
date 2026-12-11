'use client';

import { EllipsisIcon } from 'lucide-react';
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
import { Menu, MenuItem, MenuPopup, MenuSeparator, MenuTrigger } from '@/registry/default/ui/menu';

export const AlertDialog3 = () => {
  const [confirmOpen, setConfirmOpen] = useState(false);

  return (
    <>
      <Menu>
        <MenuTrigger render={<Button aria-label="Order actions" size="icon" variant="outline" />}>
          <EllipsisIcon aria-hidden="true" />
        </MenuTrigger>
        <MenuPopup align="end">
          <MenuItem>Track delivery</MenuItem>
          <MenuItem>Download invoice</MenuItem>
          <MenuSeparator />
          <MenuItem onClick={() => setConfirmOpen(true)} variant="destructive">
            Cancel order…
          </MenuItem>
        </MenuPopup>
      </Menu>

      {/* The alert dialog sits outside the menu, so it stays open when the menu closes. */}
      <AlertDialog onOpenChange={setConfirmOpen} open={confirmOpen}>
        <AlertDialogPopup>
          <AlertDialogHeader>
            <AlertDialogTitle>Cancel order 4821?</AlertDialogTitle>
            <AlertDialogDescription>
              The warehouse stops packing it and the customer gets an email.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogClose render={<Button variant="ghost" />}>Keep order</AlertDialogClose>
            <AlertDialogClose render={<Button variant="destructive" />}>
              Cancel order
            </AlertDialogClose>
          </AlertDialogFooter>
        </AlertDialogPopup>
      </AlertDialog>
    </>
  );
};
