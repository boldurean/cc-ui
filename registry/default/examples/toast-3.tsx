'use client';

import { Button } from '@/registry/default/ui/button';
import { toastManager } from '@/registry/default/ui/toast';

export function Toast3() {
  return (
    <Button
      onClick={() => {
        toastManager.add({
          description: 'PO-48213 goes to Hartmann.',
          title: 'Sending the order',
          type: 'loading',
        });
      }}
      variant="outline"
    >
      Loading Toast
    </Button>
  );
}
