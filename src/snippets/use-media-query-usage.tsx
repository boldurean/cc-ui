import type { ReactNode } from 'react';
import { useMediaQuery } from '@/registry/default/hooks/use-media-query';
import {
  Dialog,
  DialogHeader,
  DialogPanel,
  DialogPopup,
  DialogTitle,
} from '@/registry/default/ui/dialog';
import {
  Drawer,
  DrawerHeader,
  DrawerPanel,
  DrawerPopup,
  DrawerTitle,
} from '@/registry/default/ui/drawer';

type WindowProps = {
  title: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  children: ReactNode;
};

export const Window = ({ title, children, ...props }: WindowProps) => {
  const isPhone = useMediaQuery('max-md');

  if (isPhone)
    return (
      <Drawer {...props}>
        <DrawerPopup showBar>
          <DrawerHeader>
            <DrawerTitle>{title}</DrawerTitle>
          </DrawerHeader>
          <DrawerPanel>{children}</DrawerPanel>
        </DrawerPopup>
      </Drawer>
    );

  return (
    <Dialog {...props}>
      <DialogPopup>
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
        </DialogHeader>
        <DialogPanel>{children}</DialogPanel>
      </DialogPopup>
    </Dialog>
  );
};
