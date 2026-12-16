'use client';

import { Button } from '@/registry/default/ui/button';
import { toastManager } from '@/registry/default/ui/toast';

export function Toast4() {
  return (
    <Button
      onClick={() => {
        const id = toastManager.add({
          actionProps: {
            children: 'Undo',
            onClick: () => {
              toastManager.close(id);
              toastManager.add({
                description: 'You find it under open orders.',
                title: 'PO-48213 is back',
                type: 'info',
              });
            },
          },
          description: 'It left the list of open orders.',
          timeout: 1000000,
          title: 'PO-48213 archived',
          type: 'success',
        });
      }}
      variant="outline"
    >
      Archive order
    </Button>
  );
}
