'use client';

import { Button } from '@/registry/default/ui/button';
import {
  Drawer,
  DrawerClose,
  DrawerDescription,
  DrawerPopup,
  DrawerTitle,
  DrawerTrigger,
} from '@/registry/default/ui/drawer';
import { cn } from 'cn';

const actions = ['Track delivery', 'Download invoice', 'Change address', 'Contact the courier'];

const cardClassName =
  'overflow-hidden rounded-2xl border bg-popover text-popover-foreground shadow-lg/5';

const actionClassName =
  'flex h-12 w-full items-center justify-center text-base outline-none hover:bg-accent focus-visible:bg-accent focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset';

// The bare drawer draws no surface, so it has no bar either. The actions sit on one card, the
// action that can't be undone sits apart on its own, and Close is the way out below them.
export const Drawer19 = () => (
  <Drawer>
    <DrawerTrigger render={<Button variant="outline" />}>Order actions</DrawerTrigger>
    <DrawerPopup variant="bare">
      <div className="mx-auto flex w-full max-w-sm flex-col gap-3 px-4 pb-4">
        <div className={cardClassName}>
          <DrawerTitle className="sr-only">Order 4821</DrawerTitle>
          <DrawerDescription className="sr-only">
            Choose what to do with the order.
          </DrawerDescription>
          <ul aria-label="Order actions" className="divide-y">
            {actions.map((action) => (
              <li key={action}>
                <DrawerClose className={actionClassName}>{action}</DrawerClose>
              </li>
            ))}
          </ul>
        </div>
        <div className={cardClassName}>
          <DrawerClose className={cn(actionClassName, 'font-medium text-destructive-foreground')}>
            Cancel order
          </DrawerClose>
        </div>
        <div className={cardClassName}>
          <DrawerClose className={cn(actionClassName, 'font-medium')}>Close</DrawerClose>
        </div>
      </div>
    </DrawerPopup>
  </Drawer>
);
