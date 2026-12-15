import { Button } from '@/registry/default/ui/button';
import {
  Popover,
  PopoverDescription,
  PopoverPopup,
  PopoverTitle,
  PopoverTrigger,
} from '@/registry/default/ui/popover';

export function Popover7() {
  return (
    <Popover>
      <PopoverTrigger render={<Button variant="outline" />}>Opening hours</PopoverTrigger>
      <PopoverPopup className="w-64">
        <PopoverTitle className="text-sm leading-5">Dublin warehouse</PopoverTitle>
        <PopoverDescription className="mt-1">
          Monday to Friday, 7:00 – 16:00. The dock closes at 15:30.
        </PopoverDescription>
      </PopoverPopup>
    </Popover>
  );
}
