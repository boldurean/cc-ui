'use client';

import { FileTextIcon } from 'lucide-react';
import { useState, type UIEvent } from 'react';
import { Badge } from '@/registry/default/ui/badge';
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
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';

const parts = [
  {
    title: '1. What is covered',
    text: 'All switches and firewalls in Dublin, Leeds, Bristol and Cork. New devices join on the day they arrive.',
  },
  {
    title: '2. Response time',
    text: 'We answer a call within 30 minutes on work days from 8:00 to 18:00. When a site is down, we answer at any hour, on weekends too.',
  },
  {
    title: '3. Spare parts',
    text: 'A new part reaches the site by the next work day. The old one goes back with the same courier.',
  },
  {
    title: '4. Price',
    text: 'The price stays the same for all 12 months. One bill comes on the first work day of each month.',
  },
  {
    title: '5. End of the contract',
    text: 'The contract ends on 31 December 2027. It goes on only when both sides say so in writing.',
  },
];

const pages = 3;
const term = '12 months from 1 January 2027';

type ReaderProps = { onRead: () => void };

const Reader = ({ onRead }: ReaderProps) => {
  const [page, setPage] = useState(1);
  const [seen, setSeen] = useState(false);

  const follow = ({ target }: UIEvent) => {
    if (!(target instanceof HTMLElement)) return;
    const share = target.scrollTop / (target.scrollHeight - target.clientHeight);
    setPage(Math.min(pages, Math.floor(share * pages) + 1));
    setSeen(seen || share > 0.98);
  };

  return (
    // The panel scrolls inside the popup, and a scroll is only heard on its way down.
    <div className="contents" onScrollCapture={follow}>
      <DialogHeader>
        <DialogTitle>Support contract</DialogTitle>
        <DialogDescription>Northlink, {term}</DialogDescription>
      </DialogHeader>
      <DialogPanel>
        <ol className="flex flex-col gap-4 text-sm">
          {parts.map(({ title, text }) => (
            <li className="flex flex-col gap-1" key={title}>
              <p className="font-semibold">{title}</p>
              <p className="text-muted-foreground">{text}</p>
            </li>
          ))}
        </ol>
      </DialogPanel>
      <DialogFooter className="sm:items-center">
        <p
          aria-live="polite"
          className="px-4 text-muted-foreground text-sm tabular-nums max-sm:order-last max-sm:py-1 sm:me-auto"
        >
          Page {page} of {pages}
        </p>
        <DialogClose render={<Button variant="ghost" />}>Later</DialogClose>
        <Button disabled={!seen} onClick={onRead}>
          I have read it
        </Button>
      </DialogFooter>
    </div>
  );
};

export function ScrollArea13() {
  const [open, setOpen] = useState(false);
  const [read, setRead] = useState(false);

  const finish = () => {
    setRead(true);
    setOpen(false);
  };

  return (
    <Frame className="w-full max-w-md">
      <FrameHeader className="h-12 flex-row items-center justify-between gap-3 px-4 py-0">
        <FrameTitle>Support contract</FrameTitle>
        <div aria-live="polite">
          <Badge variant={read ? 'success' : 'warning'}>{read ? 'Read' : 'Not read yet'}</Badge>
        </div>
      </FrameHeader>
      <FramePanel className="flex items-center gap-3 px-4 py-3">
        <FileTextIcon aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />
        <div className="min-w-0 flex-1">
          <p className="font-medium text-sm leading-5">Northlink</p>
          <p className="text-muted-foreground text-xs leading-4">{term}</p>
        </div>
        <Dialog onOpenChange={setOpen} open={open}>
          <DialogTrigger render={<Button className="min-w-24" variant="outline" />}>
            {read ? 'Read again' : 'Read'}
          </DialogTrigger>
          {/* A low popup keeps the text longer than its place on every screen. */}
          <DialogPopup
            className="max-h-[min(90dvh,--spacing(90))] sm:max-w-96"
            showCloseButton={false}
          >
            <Reader onRead={finish} />
          </DialogPopup>
        </Dialog>
      </FramePanel>
    </Frame>
  );
}
