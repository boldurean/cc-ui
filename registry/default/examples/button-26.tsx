'use client';

import { StarIcon } from 'lucide-react';
import { useState } from 'react';
import { Toggle } from '@/registry/default/ui/toggle';

export function Button26() {
  const [isStarred, setIsStarred] = useState(false);
  const count = isStarred ? 730 : 729;

  return (
    <Toggle onPressedChange={setIsStarred} pressed={isStarred} variant="outline">
      <StarIcon
        aria-hidden="true"
        className={isStarred ? 'fill-yellow-500 text-yellow-500' : undefined}
      />
      <span className="flex items-baseline gap-2">
        Starred
        <span className="text-muted-foreground text-xs tabular-nums">{count}</span>
      </span>
    </Toggle>
  );
}
