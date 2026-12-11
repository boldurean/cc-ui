'use client';

import { Button } from '@/registry/default/ui/button';
import { toastManager } from '@/registry/default/ui/toast';

const DEDUP_ID = 'dedup-toast';

export function Toast10() {
  return (
    <Button
      onClick={() => {
        toastManager.add({
          description: 'Pressing again updates this toast instead of stacking another.',
          id: DEDUP_ID,
          title: 'Saved',
          type: 'success',
        });
      }}
      variant="outline"
    >
      One success toast
    </Button>
  );
}
