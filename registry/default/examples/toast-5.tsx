'use client';

import { Button } from '@/registry/default/ui/button';
import { toastManager } from '@/registry/default/ui/toast';

export function Toast5() {
  return (
    <Button
      onClick={async () => {
        try {
          await toastManager.promise(
            new Promise<string>((resolve, reject) => {
              const shouldSucceed = Math.random() > 0.3;
              setTimeout(() => {
                if (shouldSucceed) {
                  resolve('PO-48213');
                } else {
                  reject(new Error('Hartmann does not answer'));
                }
              }, 2000);
            }),
            {
              error: () => ({
                description: 'Try again in a minute.',
                title: 'Couldn’t send the order',
              }),
              loading: {
                description: 'PO-48213 goes to Hartmann.',
                title: 'Sending the order',
              },
              success: (order: string) => ({
                description: `Hartmann has ${order} now.`,
                title: 'Order sent',
              }),
            }
          );
        } catch {
          // The promise toast already presents the failure.
        }
      }}
      variant="outline"
    >
      Send order
    </Button>
  );
}
