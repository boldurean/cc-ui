import { useEffect, useLayoutEffect } from 'react';
import { newIds, readChangelog, startReading, unreadCount, useLastRead } from '@/lib/last-read';
import { pullUrl } from '@/lib/shared';
import { Badge } from '@/registry/default/ui/badge';

const dayFormat = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
});

const changesText = (count: number) => (count === 1 ? '1 change' : `${count} changes`);

export const useUnreadChanges = () => {
  useEffect(startReading, []);
  return unreadCount(useLastRead());
};

export const LastVisit = () => {
  const last = useLastRead();
  const count = newIds(last).length;
  useLayoutEffect(readChangelog, []);

  return (
    <p className="min-h-[1lh]">
      {last && count > 0 ? (
        <>
          <strong>{changesText(count)}</strong> since your last visit on{' '}
          {dayFormat.format(last.beforeAt)}.
        </>
      ) : null}
      {last && count === 0 ? 'You are up to date. The next changes will be marked here.' : null}
    </p>
  );
};

export const NewMark = ({ id }: { id: string }) =>
  newIds(useLastRead()).includes(id) ? (
    <Badge variant="jade" className="mr-1.5 align-[0.1em]">
      New
    </Badge>
  ) : null;

export const PullLink = ({ pr }: { pr: number | string }) => (
  <a
    href={pullUrl(pr)}
    target="_blank"
    rel="noreferrer"
    aria-label={`Pull request ${pr} on GitHub`}
    className="rounded-sm text-sm whitespace-nowrap text-muted-foreground tabular-nums underline decoration-muted-foreground/32 underline-offset-4 outline-none hover:text-foreground hover:decoration-foreground focus-visible:ring-2 focus-visible:ring-ring"
  >
    #{pr}
  </a>
);
