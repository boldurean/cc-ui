'use client';

import { BellIcon } from 'lucide-react';
import { Button } from '@/registry/default/ui/button';
import {
  Popover,
  PopoverCreateHandle,
  PopoverDescription,
  PopoverPopup,
  PopoverTitle,
  PopoverTrigger,
} from '@/registry/default/ui/popover';

// The handle links a trigger to a popover that lives elsewhere in the tree.
const notificationsPopover = PopoverCreateHandle();

export const Popover5 = () => (
  <>
    <PopoverTrigger
      handle={notificationsPopover}
      render={<Button aria-label="Notifications" size="icon" variant="outline" />}
    >
      <BellIcon aria-hidden="true" />
    </PopoverTrigger>

    <Popover handle={notificationsPopover}>
      <PopoverPopup className="w-64">
        <PopoverTitle className="text-base">Notifications</PopoverTitle>
        <PopoverDescription>You have no new notifications.</PopoverDescription>
      </PopoverPopup>
    </Popover>
  </>
);
