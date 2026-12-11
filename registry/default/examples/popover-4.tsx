'use client';

import { Button } from '@/registry/default/ui/button';
import {
  Popover,
  PopoverDescription,
  PopoverPopup,
  PopoverTitle,
  PopoverTrigger,
} from '@/registry/default/ui/popover';

export const Popover4 = () => (
  <Popover>
    <PopoverTrigger delay={300} openOnHover render={<Button variant="outline" />}>
      Stock level
    </PopoverTrigger>
    <PopoverPopup className="w-64">
      <PopoverTitle className="text-base">42 in stock</PopoverTitle>
      <PopoverDescription>Main warehouse. The next delivery arrives on Friday.</PopoverDescription>
    </PopoverPopup>
  </Popover>
);
