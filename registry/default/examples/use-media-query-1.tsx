'use client';

import { CheckIcon, XIcon } from 'lucide-react';
import { useMediaQuery } from '@/registry/default/hooks/use-media-query';
import { Badge } from '@/registry/default/ui/badge';

const Width = ({ name }: { name: 'sm' | 'md' | 'lg' | 'xl' | '2xl' }) => {
  const isReached = useMediaQuery(name);
  return (
    <li>
      <Badge size="lg" variant={isReached ? 'success' : 'error'}>
        {isReached ? <CheckIcon aria-hidden="true" /> : <XIcon aria-hidden="true" />}
        {name}
        <span className="sr-only">{isReached ? ', reached' : ', not reached'}</span>
      </Badge>
    </li>
  );
};

export function UseMediaQuery1() {
  const isPhone = useMediaQuery('max-md');

  return (
    <div className="flex flex-col items-center gap-3 p-3">
      <ul className="flex flex-wrap justify-center gap-1.5">
        <Width name="sm" />
        <Width name="md" />
        <Width name="lg" />
        <Width name="xl" />
        <Width name="2xl" />
      </ul>
      <p className="text-center text-muted-foreground text-sm">
        {isPhone ? 'A drawer fits here' : 'A dialog fits here'}
      </p>
    </div>
  );
}
