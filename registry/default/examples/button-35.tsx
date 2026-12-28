'use client';

import { useCopy } from '@/registry/default/hooks/use-copy';
import { Button } from '@/registry/default/ui/button';
import { CopyStateIcon } from '@/registry/default/ui/copy-state-icon';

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
      <CopyStateIcon state={state} />
    </Button>
  );
}
