import { ChevronLeftIcon } from 'lucide-react';
import { Button } from '@/registry/default/ui/button';

export function Button20() {
  return (
    <Button variant="link">
      <ChevronLeftIcon aria-hidden="true" />
      Go back
    </Button>
  );
}
