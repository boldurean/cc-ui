import { Button } from '@/registry/default/ui/button';
import {
  Dialog,
  DialogClose,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogPanel,
  DialogPopup,
  DialogTitle,
  DialogTrigger,
} from '@/registry/default/ui/dialog';
import {
  Frame,
  FrameDescription,
  FrameHeader,
  FramePanel,
  FrameTitle,
} from '@/registry/default/ui/frame';

const lines = [
  { name: 'SSD, 960 GB', count: 24, shelf: 'A2' },
  { name: 'Power cable set', count: 12, shelf: 'C1' },
  { name: 'Patch cable, 3 m', count: 40, shelf: 'B4' },
];

export const Dialog20 = () => (
  <Dialog>
    <DialogTrigger render={<Button variant="outline" />}>Pack order…</DialogTrigger>
    <DialogPopup className="sm:max-w-115" showCloseButton={false}>
      <DialogHeader>
        <DialogTitle>Pack order PO-48217</DialogTitle>
        <DialogDescription>The truck to Bristol leaves at 15:00.</DialogDescription>
      </DialogHeader>
      <DialogPanel>
        <Frame>
          <FrameHeader className="flex-row items-center justify-between py-2.5 ps-4">
            <FrameTitle>{lines.length} parts</FrameTitle>
            <FrameDescription>Box 1 of 1</FrameDescription>
          </FrameHeader>
          <FramePanel className="px-4 py-1">
            <ul className="divide-y text-sm">
              {lines.map(({ name, count, shelf }) => (
                <li className="flex h-10 items-center gap-4" key={name}>
                  <span className="flex-1">{name}</span>
                  <span className="text-muted-foreground">Shelf {shelf}</span>
                  <span className="w-12 text-end tabular-nums">× {count}</span>
                </li>
              ))}
            </ul>
          </FramePanel>
        </Frame>
      </DialogPanel>
      <DialogFooter>
        <Button className="sm:me-auto" variant="ghost">
          Print label
        </Button>
        <DialogClose render={<Button variant="ghost" />}>Cancel</DialogClose>
        <DialogClose render={<Button />}>Packed</DialogClose>
      </DialogFooter>
    </DialogPopup>
  </Dialog>
);
