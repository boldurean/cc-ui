import { PlusIcon } from 'lucide-react';
import { Button } from '@/registry/default/ui/button';

export function Button13() {
  return (
    <Button aria-label="Add" size="icon">
      <PlusIcon aria-hidden="true" />
    </Button>
  );
}
