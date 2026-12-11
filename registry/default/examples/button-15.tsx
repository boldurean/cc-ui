import { PlusIcon } from 'lucide-react';
import { Button } from '@/registry/default/ui/button';

export function Button15() {
  return (
    <Button aria-label="Add" size="icon-lg">
      <PlusIcon aria-hidden="true" />
    </Button>
  );
}
