import { Button } from '@/registry/default/ui/button';
import {
  Drawer,
  DrawerClose,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerPopup,
  DrawerTitle,
  DrawerTrigger,
} from '@/registry/default/ui/drawer';

export function Drawer20() {
  return (
    <Drawer>
      <DrawerTrigger render={<Button variant="outline" />}>Call Tim…</DrawerTrigger>
      <DrawerPopup className="sm:mx-auto sm:max-w-90" showBar showCloseButton variant="inset">
        <DrawerHeader>
          <DrawerTitle>Call Tim now?</DrawerTitle>
          <DrawerDescription>
            Tim is in the server room in Dublin until 15:00 and may not hear the phone.
          </DrawerDescription>
        </DrawerHeader>
        <DrawerFooter className="flex-row pt-0 *:flex-1" variant="bare">
          <DrawerClose render={<Button size="lg" variant="outline" />}>Write instead</DrawerClose>
          <DrawerClose render={<Button size="lg" />}>Call Tim</DrawerClose>
        </DrawerFooter>
      </DrawerPopup>
    </Drawer>
  );
}
