import { ChevronRightIcon } from 'lucide-react';
import { Button } from '@/registry/default/ui/button';

export function Button21() {
  return (
    <Button className="h-auto! gap-4 px-4 py-3 text-left" variant="outline">
      <div className="flex flex-col gap-0.5">
        <h3>Plan a rack</h3>
        <p className="whitespace-break-spaces font-normal text-muted-foreground">
          Servers, switches and power
        </p>
      </div>
      <ChevronRightIcon
        aria-hidden="true"
        className="in-[[data-slot=button]:hover]:translate-x-0.5 transition-transform"
      />
    </Button>
  );
}
