'use client';

import { useMediaQuery } from '@/registry/default/hooks/use-media-query';
import { Badge } from '@/registry/default/ui/badge';

const Width = ({ name }: { name: 'sm' | 'md' | 'lg' | 'xl' | '2xl' }) => {
  const isReached = useMediaQuery(name);
  return (
    <li>
      <Badge variant={isReached ? 'default' : 'outline'}>
        {name}
        <span className="sr-only">{isReached ? ', reached' : ', not reached'}</span>
      </Badge>
    </li>
  );
};

export function UseMediaQuery1() {
  const isTouch = useMediaQuery({ pointer: 'coarse' });

  return (
    <div className="flex flex-col items-center gap-3">
      <ul className="flex gap-1.5">
        <Width name="sm" />
        <Width name="md" />
        <Width name="lg" />
        <Width name="xl" />
        <Width name="2xl" />
      </ul>
      <p className="text-center text-muted-foreground text-sm">
        {isTouch ? 'You use a finger.' : 'You use a mouse.'} Make the window smaller to see the
        widths change.
      </p>
    </div>
  );
}
