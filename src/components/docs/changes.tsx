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

/** How many changes worth a notice came out since this reader last opened the Changelog. */
export const useUnreadChanges = () => {
  useEffect(startReading, []);
  return unreadCount(useLastRead());
};

/** The line on top of the Changelog. Showing it is what counts as reading the page. The line keeps
 *  its height while the browser is asked, so the list below never jumps. */
export const LastVisit = () => {
  const last = useLastRead();
  const count = newIds(last).length;
  // Before the paint, so the marks of an older visit never flash.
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

/** Stands before a change the reader has not seen yet. Jade, as a Cobalt one melts into the link
 *  right after it. */
export const NewMark = ({ id }: { id: string }) =>
  newIds(useLastRead()).includes(id) ? (
    <Badge variant="jade" className="mr-1.5 align-[0.1em]">
      New
    </Badge>
  ) : null;

/** The pull request a change came with: the reason and the code. Quieter than the link to the
 *  component, which is what most people are after. */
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
