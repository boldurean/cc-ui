'use client';

import { CheckIcon, CopyIcon } from 'lucide-react';
import { useCopy } from '@/registry/default/hooks/use-copy';
import { Button } from '@/registry/default/ui/button';

const orderNumber = 'PO-48213';

const words = {
  copied: 'Copied',
  failed: 'Your browser did not allow it. Select the number and copy it.',
  idle: '',
};

export function UseCopy1() {
  const { copy, state } = useCopy();

  return (
    <div className="flex flex-col items-center gap-2">
      <Button
        icon={
          state === 'copied' ? <CheckIcon aria-hidden="true" /> : <CopyIcon aria-hidden="true" />
        }
        onClick={() => copy(orderNumber)}
        variant="outline"
      >
        Copy {orderNumber}
      </Button>
      <output className="min-h-5 text-center text-muted-foreground text-sm">{words[state]}</output>
    </div>
  );
}
