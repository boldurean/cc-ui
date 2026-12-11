import { Button } from '@/registry/default/ui/button';
import {
  Popover,
  PopoverClose,
  PopoverDescription,
  PopoverPopup,
  PopoverTitle,
  PopoverTrigger,
} from '@/registry/default/ui/popover';

export const StockLevel = () => (
  <Popover>
    <PopoverTrigger render={<Button variant="outline" />}>Stock</PopoverTrigger>
    <PopoverPopup className="w-80">
      <div className="mb-4">
        <PopoverTitle className="text-base">12 in stock</PopoverTitle>
        <PopoverDescription>The next delivery of 40 arrives on 14 December.</PopoverDescription>
      </div>
      <PopoverClose render={<Button variant="outline" />}>Close</PopoverClose>
    </PopoverPopup>
  </Popover>
);
