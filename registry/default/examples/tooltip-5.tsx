'use client';

import { DownloadIcon, Share2Icon, Trash2Icon } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import {
  Tooltip,
  TooltipCreateHandle,
  TooltipPopup,
  type TooltipPrimitive,
  TooltipProvider,
  TooltipTrigger,
} from '@/registry/default/ui/tooltip';

const toolbarTooltip = TooltipCreateHandle();

const actions = [
  { icon: DownloadIcon, id: 'file-download', label: 'Download' },
  { icon: Share2Icon, id: 'file-share', label: 'Share' },
  { icon: Trash2Icon, id: 'file-delete', label: 'Delete' },
];

const findLabel = (id: string | null) => actions.find((action) => action.id === id)?.label;

export const Tooltip5 = () => {
  const [open, setOpen] = useState(false);
  const [triggerId, setTriggerId] = useState<string | null>(null);

  // Keep the last trigger while the tooltip closes, so its text stays during the fade.
  const handleOpenChange = (
    nextOpen: boolean,
    eventDetails: TooltipPrimitive.Root.ChangeEventDetails
  ) => {
    setOpen(nextOpen);
    setTriggerId((current) => eventDetails.trigger?.id ?? current);
  };

  const pointToDelete = () => {
    setTriggerId('file-delete');
    setOpen(true);
  };

  return (
    <TooltipProvider>
      <div className="flex flex-wrap items-center justify-center gap-4">
        <div className="flex gap-1">
          {actions.map(({ icon: Icon, id, label }) => (
            <TooltipTrigger
              handle={toolbarTooltip}
              id={id}
              key={id}
              render={<Button aria-label={label} size="icon" variant="ghost" />}
            >
              <Icon aria-hidden="true" />
            </TooltipTrigger>
          ))}
        </div>
        <Button onClick={pointToDelete} variant="outline">
          Where is Delete?
        </Button>
      </div>

      <Tooltip
        handle={toolbarTooltip}
        onOpenChange={handleOpenChange}
        open={open}
        triggerId={triggerId}
      >
        <TooltipPopup>{findLabel(triggerId)}</TooltipPopup>
      </Tooltip>
    </TooltipProvider>
  );
};
