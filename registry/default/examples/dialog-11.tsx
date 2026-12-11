'use client';

import { XIcon } from 'lucide-react';
import { Button } from '@/registry/default/ui/button';
import {
  Dialog,
  DialogClose,
  DialogDescription,
  DialogPopup,
  DialogTitle,
  DialogTrigger,
} from '@/registry/default/ui/dialog';
import { Kbd, KbdGroup } from '@/registry/default/ui/kbd';

const shortcuts = [
  { keys: ['⌘', 'K'], label: 'Search' },
  { keys: ['⌘', 'N'], label: 'New order' },
  { keys: ['⌘', 'S'], label: 'Save' },
  { keys: ['⌘', 'P'], label: 'Print' },
  { keys: ['⇧', '⌘', 'E'], label: 'Export as CSV' },
  { keys: ['Esc'], label: 'Close a dialog' },
];

// The bare popup draws no surface, so the close button can sit outside the card, above its
// corner, and the card draws its own.
export const Dialog11 = () => (
  <Dialog>
    <DialogTrigger render={<Button variant="outline" />}>Keyboard shortcuts</DialogTrigger>
    <DialogPopup
      bottomStickOnMobile={false}
      className="max-w-md gap-3"
      showCloseButton={false}
      variant="bare"
    >
      <DialogClose
        aria-label="Close"
        className="self-end"
        render={<Button size="icon" variant="secondary" />}
      >
        <XIcon aria-hidden="true" />
      </DialogClose>
      <div className="flex flex-col gap-4 rounded-2xl border bg-popover p-6 text-popover-foreground shadow-lg/5">
        <div className="flex flex-col gap-1">
          <DialogTitle className="font-semibold text-lg">Keyboard shortcuts</DialogTitle>
          <DialogDescription className="text-muted-foreground text-sm">
            They work on every page.
          </DialogDescription>
        </div>
        <ul className="flex flex-col gap-2 text-sm">
          {shortcuts.map(({ keys, label }) => (
            <li className="flex items-center justify-between gap-4" key={label}>
              {label}
              <KbdGroup>
                {keys.map((key) => (
                  <Kbd key={key}>{key}</Kbd>
                ))}
              </KbdGroup>
            </li>
          ))}
        </ul>
      </div>
    </DialogPopup>
  </Dialog>
);
