'use client';

import { Button } from '@/registry/default/ui/button';
import { toastManager } from '@/registry/default/ui/toast';

export function Toast3() {
  return (
    <Button
      onClick={() => {
        toastManager.add({
          description: 'Please wait while we process your request.',
          title: 'Loading…',
          type: 'loading',
        });
      }}
      variant="outline"
    >
      Loading Toast
    </Button>
  );
}
