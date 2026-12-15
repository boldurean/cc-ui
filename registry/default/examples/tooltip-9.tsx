'use client';

import { FileIcon } from 'lucide-react';
import { FramePanel } from '@/registry/default/ui/frame';
import {
  Tooltip,
  TooltipPopup,
  type TooltipPrimitive,
  TooltipTrigger,
} from '@/registry/default/ui/tooltip';

const files = [
  { id: 'invoice', name: 'Invoice INV-2041.pdf', size: '184 KB' },
  { id: 'drawing', name: 'Drawing PC-204.pdf', size: '2.4 MB' },
  { id: 'damage', name: 'Damage report.pdf', size: '2 MB' },
  { id: 'packing-list', name: 'Packing list PO-48213, signed by Fergal Coffey.pdf', size: '96 KB' },
];

const isCut = (element?: Element) =>
  element !== undefined && element.scrollWidth > element.clientWidth;

// A name that fits needs no second copy, so its tooltip stays closed.
const openOnlyWhenCut = (open: boolean, details: TooltipPrimitive.Root.ChangeEventDetails) => {
  if (open && !isCut(details.trigger)) details.cancel();
};

const FileName = ({ id, name }: { id: string; name: string }) => (
  <Tooltip onOpenChange={openOnlyWhenCut}>
    <TooltipTrigger
      render={
        <a
          className="min-w-0 flex-1 truncate rounded-sm outline-none after:absolute after:inset-0 focus-visible:ring-2 focus-visible:ring-ring"
          href={`#${id}`}
        >
          {name}
        </a>
      }
    />
    <TooltipPopup align="start" side="bottom" sideOffset={8}>
      {name}
    </TooltipPopup>
  </Tooltip>
);

export function Tooltip9() {
  return (
    <FramePanel className="w-full max-w-82 overflow-hidden p-0">
      <ul aria-label="Files of the order">
        {files.map(({ id, name, size }) => (
          <li
            className="relative flex h-11 items-center gap-3 border-t px-4 text-sm first:border-t-0 hover:bg-muted"
            key={id}
          >
            <FileIcon aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />
            <FileName id={id} name={name} />
            <span className="shrink-0 text-muted-foreground tabular-nums">{size}</span>
          </li>
        ))}
      </ul>
    </FramePanel>
  );
}
