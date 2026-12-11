'use client';

import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import {
  Drawer,
  DrawerClose,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerPopup,
  DrawerSwipeArea,
  DrawerTitle,
} from '@/registry/default/ui/drawer';

// The frame stands in for a phone screen. The drawer and its swipe area stay inside it.
export const Drawer16 = () => {
  const [frame, setFrame] = useState<HTMLDivElement | null>(null);

  return (
    <div
      className="relative flex h-80 w-96 max-w-full transform-gpu items-center justify-center overflow-hidden rounded-2xl border p-6 pe-12 text-center"
      ref={setFrame}
    >
      <p className="text-muted-foreground text-sm">
        Drag from the right edge of this frame to open the recent orders.
      </p>
      <Drawer position="right">
        <DrawerSwipeArea className="flex items-center justify-center">
          <span aria-hidden="true" className="h-12 w-1 rounded-full bg-muted-foreground/40" />
        </DrawerSwipeArea>
        <DrawerPopup portalProps={{ container: frame }}>
          <DrawerHeader>
            <DrawerTitle>Recent orders</DrawerTitle>
            <DrawerDescription>Order 4821 ships on 12 December.</DrawerDescription>
          </DrawerHeader>
          <DrawerFooter variant="bare">
            <DrawerClose render={<Button variant="outline" />}>Close</DrawerClose>
          </DrawerFooter>
        </DrawerPopup>
      </Drawer>
    </div>
  );
};
