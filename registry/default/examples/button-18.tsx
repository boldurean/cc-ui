import { Button } from '@/registry/default/ui/button';
import { Loader } from '@/registry/default/ui/loader';

export function Button18() {
  return (
    <Button disabled>
      <Loader size="compact" aria-hidden="true" />
      Saving the order
    </Button>
  );
}
