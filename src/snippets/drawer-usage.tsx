import type { ReactNode } from 'react';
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

export const OrderNotes = ({ children }: { children: ReactNode }) => (
  <Drawer>
    <DrawerTrigger render={<Button variant="outline" />}>Notes</DrawerTrigger>
    <DrawerPopup showBar>
      <DrawerHeader>
        <DrawerTitle>Order notes</DrawerTitle>
        <DrawerDescription>
          The warehouse sees these notes when it packs the order.
        </DrawerDescription>
      </DrawerHeader>
      <DrawerPanel>{children}</DrawerPanel>
      <DrawerFooter>
        <DrawerClose render={<Button variant="outline" />}>Done</DrawerClose>
      </DrawerFooter>
    </DrawerPopup>
  </Drawer>
);
