'use client';

import { ArchiveIcon } from 'lucide-react';
import { Button } from '@/registry/default/ui/button';
import {
  Tooltip,
  TooltipCreateHandle,
  TooltipPopup,
  TooltipTrigger,
} from '@/registry/default/ui/tooltip';

// The handle links a trigger to a tooltip that lives elsewhere in the tree.
const archiveTooltip = TooltipCreateHandle();

export const Tooltip4 = () => (
  <>
    <TooltipTrigger
      handle={archiveTooltip}
      render={<Button aria-label="Archive" size="icon" variant="outline" />}
    >
      <ArchiveIcon aria-hidden="true" />
    </TooltipTrigger>

    <Tooltip handle={archiveTooltip}>
      <TooltipPopup>Archive</TooltipPopup>
    </Tooltip>
  </>
);
