'use client';

import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import {
  Drawer,
  DrawerClose,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerIndent,
  DrawerIndentBackground,
  DrawerPopup,
  DrawerProvider,
  DrawerTitle,
  DrawerTrigger,
} from '@/registry/default/ui/drawer';

// In an app, DrawerProvider and DrawerIndent wrap the whole page. Here they wrap a small frame,
// and the drawer opens inside it.
export const Drawer14 = () => {
  const [frame, setFrame] = useState<HTMLDivElement | null>(null);

  return (
    <DrawerProvider>
      <div
        className="relative h-80 w-96 max-w-full transform-gpu overflow-hidden rounded-2xl border"
        ref={setFrame}
      >
        <DrawerIndentBackground />
        <DrawerIndent className="flex h-full flex-col items-center justify-center gap-3 p-6 text-center">
          <p className="font-medium">Order 4821</p>
          <p className="text-muted-foreground text-sm">Three items, ships on 12 December.</p>
          <Drawer>
            <DrawerTrigger render={<Button variant="outline" />}>Track delivery</DrawerTrigger>
            <DrawerPopup portalProps={{ container: frame }} showBar>
              <DrawerHeader className="text-center">
                <DrawerTitle>On its way</DrawerTitle>
                <DrawerDescription>
                  The parcel left the north warehouse this morning.
                </DrawerDescription>
              </DrawerHeader>
              <DrawerFooter className="justify-center sm:justify-center" variant="bare">
                <DrawerClose render={<Button variant="outline" />}>Close</DrawerClose>
              </DrawerFooter>
            </DrawerPopup>
          </Drawer>
        </DrawerIndent>
      </div>
    </DrawerProvider>
  );
};
