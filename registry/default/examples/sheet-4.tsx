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

export function Sheet4() {
  return (
    <Sheet>
      <SheetTrigger render={<Button variant="outline" />}>Holiday hours</SheetTrigger>
      <SheetPopup>
        <SheetHeader>
          <SheetTitle>Holiday hours</SheetTitle>
        </SheetHeader>
        <SheetPanel>
          <SheetDescription className="flex flex-col gap-3 leading-5" render={<div />}>
            <p>
              Dublin closes on Thursday, 24 December, at noon and opens again on Monday, 28
              December, at 7:00.
            </p>
            <p>Orders you place in between go out on the 28th.</p>
            <p>The other sites only close on 25 December.</p>
          </SheetDescription>
        </SheetPanel>
        <SheetFooter>
          <SheetClose render={<Button />}>Got it</SheetClose>
        </SheetFooter>
      </SheetPopup>
    </Sheet>
  );
}
