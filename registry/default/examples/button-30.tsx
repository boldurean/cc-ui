import { ArrowRightIcon } from 'lucide-react';
import { Button } from '@/registry/default/ui/button';

export function Button30() {
  return (
    <Button>
      Get started
      <ArrowRightIcon
        aria-hidden="true"
        className="in-[[data-slot=button]:hover]:translate-x-0.5 transition-transform"
      />
    </Button>
  );
}
