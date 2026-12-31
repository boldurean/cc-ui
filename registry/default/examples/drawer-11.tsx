'use client';

import { useState } from 'react';
import { Button, buttonVariants } from '@/registry/default/ui/button';
import {
  Drawer,
  DrawerHeader,
  DrawerPanel,
  DrawerPopup,
  DrawerTitle,
  DrawerTrigger,
} from '@/registry/default/ui/drawer';

const pages = [
  { name: 'Home', href: '#home' },
  { name: 'Orders', href: '#orders' },
  { name: 'Stock', href: '#stock' },
  { name: 'Help', href: '#help' },
];

export function Drawer11() {
  const [open, setOpen] = useState(false);

  return (
    <Drawer onOpenChange={setOpen} open={open}>
      <DrawerTrigger render={<Button variant="outline" />}>Open menu</DrawerTrigger>
      <DrawerPopup showBar showCloseButton>
        <DrawerHeader>
          <DrawerTitle>Menu</DrawerTitle>
        </DrawerHeader>
        <DrawerPanel>
          <nav aria-label="Main" className="-mx-[calc(--spacing(3)-1px)] flex flex-col gap-0.5">
            {pages.map(({ name, href }) => (
              <a
                className={buttonVariants({ className: 'justify-start', variant: 'ghost' })}
                href={href}
                key={href}
                onClick={() => setOpen(false)}
              >
                {name}
              </a>
            ))}
          </nav>
        </DrawerPanel>
      </DrawerPopup>
    </Drawer>
  );
}
