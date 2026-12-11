import { Button } from '@/registry/default/ui/button';
import {
  Drawer,
  DrawerClose,
  DrawerHeader,
  DrawerPanel,
  DrawerPopup,
  DrawerTitle,
  DrawerTrigger,
} from '@/registry/default/ui/drawer';

export function Drawer11() {
  return (
    <Drawer position="left">
      <DrawerTrigger render={<Button variant="outline" />}>Open menu</DrawerTrigger>
      <DrawerPopup showCloseButton variant="straight">
        <DrawerHeader>
          <DrawerTitle>Menu</DrawerTitle>
        </DrawerHeader>
        <DrawerPanel>
          <nav className="-mx-[calc(--spacing(3)-1px)] flex flex-col gap-0.5">
            <DrawerClose
              nativeButton={false}
              render={
                <Button
                  className="justify-start"
                  nativeButton={false}
                  render={({ children, ...props }) => (
                    <a {...props} href="#drawer-11">
                      {children}
                    </a>
                  )}
                  variant="ghost"
                />
              }
            >
              Home
            </DrawerClose>
            <DrawerClose
              nativeButton={false}
              render={
                <Button
                  className="justify-start"
                  nativeButton={false}
                  render={({ children, ...props }) => (
                    <a {...props} href="#drawer-11">
                      {children}
                    </a>
                  )}
                  variant="ghost"
                />
              }
            >
              Profile
            </DrawerClose>
            <DrawerClose
              nativeButton={false}
              render={
                <Button
                  className="justify-start"
                  nativeButton={false}
                  render={({ children, ...props }) => (
                    <a {...props} href="#drawer-11">
                      {children}
                    </a>
                  )}
                  variant="ghost"
                />
              }
            >
              Settings
            </DrawerClose>
            <DrawerClose
              nativeButton={false}
              render={
                <Button
                  className="justify-start"
                  nativeButton={false}
                  render={({ children, ...props }) => (
                    <a {...props} href="#drawer-11">
                      {children}
                    </a>
                  )}
                  variant="ghost"
                />
              }
            >
              Sign out
            </DrawerClose>
          </nav>
        </DrawerPanel>
      </DrawerPopup>
    </Drawer>
  );
}
