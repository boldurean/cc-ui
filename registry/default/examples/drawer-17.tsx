'use client';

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

export const Drawer17 = () => (
  <Drawer disablePointerDismissal modal={false} position="right">
    <DrawerTrigger render={<Button variant="outline" />}>Show stock levels</DrawerTrigger>
    <DrawerPopup>
      <DrawerHeader>
        <DrawerTitle>Stock levels</DrawerTitle>
        <DrawerDescription>
          The page stays usable while this is open. Close it with the button or a swipe.
        </DrawerDescription>
      </DrawerHeader>
      <DrawerPanel>
        <ul className="flex flex-col gap-2 text-sm">
          <li>USB-C dock, 100 W · 12 in stock</li>
          <li>Monitor, 27 inch · 3 in stock</li>
          <li>Keyboard, UK layout · out of stock</li>
        </ul>
      </DrawerPanel>
      <DrawerFooter variant="bare">
        <DrawerClose render={<Button variant="outline" />}>Close</DrawerClose>
      </DrawerFooter>
    </DrawerPopup>
  </Drawer>
);
