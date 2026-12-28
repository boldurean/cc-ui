'use client';

import { CheckIcon, CopyIcon } from 'lucide-react';
import { useCopy } from '@/registry/default/hooks/use-copy';
import { Button } from '@/registry/default/ui/button';

const words = { copied: 'Copied', failed: 'Not copied', idle: 'Copy' };

export function Button36() {
  const { copy, state } = useCopy();

  return (
    <Button onClick={() => copy('Text copied!')} variant="outline">
      {state === 'copied' ? <CheckIcon aria-hidden="true" /> : <CopyIcon aria-hidden="true" />}
      {words[state]}
    </Button>
  );
}
