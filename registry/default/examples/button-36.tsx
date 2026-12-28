'use client';

import { useCopy } from '@/registry/default/hooks/use-copy';
import { Button } from '@/registry/default/ui/button';
import { CopyStateIcon } from '@/registry/default/ui/copy-state-icon';

const words = { copied: 'Copied', failed: 'Not copied', idle: 'Copy' };

export function Button36() {
  const { copy, state } = useCopy();

  return (
    <Button onClick={() => copy('Text copied!')} variant="outline">
      <CopyStateIcon state={state} />
      {words[state]}
    </Button>
  );
}
