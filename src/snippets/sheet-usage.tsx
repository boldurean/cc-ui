import type { ReactNode } from 'react';
import { Button } from '@/registry/default/ui/button';
import {
  Sheet,
  SheetClose,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetPanel,
  SheetPopup,
  SheetTitle,
  SheetTrigger,
} from '@/registry/default/ui/sheet';

export const OrderDetails = ({ children }: { children: ReactNode }) => (
  <Sheet>
    <SheetTrigger render={<Button variant="outline" />}>Details</SheetTrigger>
    <SheetPopup side="right">
      <SheetHeader>
        <SheetTitle>Order 40-1187</SheetTitle>
        <SheetDescription>Placed on 8 December, 14 parts.</SheetDescription>
      </SheetHeader>
      <SheetPanel>{children}</SheetPanel>
      <SheetFooter>
        <SheetClose render={<Button variant="ghost" />}>Close</SheetClose>
      </SheetFooter>
    </SheetPopup>
  </Sheet>
);
