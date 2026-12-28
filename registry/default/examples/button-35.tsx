'use client';

import { CheckIcon, CopyIcon } from 'lucide-react';
import { useCopy } from '@/registry/default/hooks/use-copy';
import { Button } from '@/registry/default/ui/button';

const words = { copied: 'Copied', failed: 'Not copied', idle: 'Copy to clipboard' };

export function Button35() {
  const { copy, state } = useCopy();

  return (
    <Button
      aria-label={words[state]}
      onClick={() => copy('Text copied!')}
      size="icon"
      variant="outline"
    >
      {state === 'copied' ? <CheckIcon aria-hidden="true" /> : <CopyIcon aria-hidden="true" />}
    </Button>
  );
}
