'use client';

import { Button } from '@/registry/default/ui/button';
import { toastManager } from '@/registry/default/ui/toast';

export function Toast2() {
  return (
    <div className="flex flex-wrap gap-2">
      <Button
        onClick={() => {
          toastManager.add({
            description: 'Hartmann packs PO-48213 today.',
            title: 'Order sent',
            type: 'success',
          });
        }}
        variant="outline"
      >
        Success Toast
      </Button>
      <Button
        onClick={() => {
          toastManager.add({
            description: 'Hartmann does not answer. Try again in a minute.',
            title: 'Couldn’t send the order',
            type: 'error',
          });
        }}
        variant="outline"
      >
        Error Toast
      </Button>
      <Button
        onClick={() => {
          toastManager.add({
            description: 'Northlink changed 86 of them today.',
            title: 'New prices are in',
            type: 'info',
          });
        }}
        variant="outline"
      >
        Info Toast
      </Button>
      <Button
        onClick={() => {
          toastManager.add({
            description: 'Only 18 SSDs are left in Dublin.',
            title: 'Order sent, stock is low',
            type: 'warning',
          });
        }}
        variant="outline"
      >
        Warning Toast
      </Button>
    </div>
  );
}
