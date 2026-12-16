'use client';

import { CheckIcon, ChevronDownIcon } from 'lucide-react';
import { useEffect, useRef, useState, type UIEvent } from 'react';
import { Button } from '@/registry/default/ui/button';
import {
  Frame,
  FrameFooter,
  FrameHeader,
  FramePanel,
  FrameTitle,
} from '@/registry/default/ui/frame';
import { Loader } from '@/registry/default/ui/loader';
import { Progress, ProgressIndicator, ProgressTrack } from '@/registry/default/ui/progress';
import { ScrollArea } from '@/registry/default/ui/scroll-area';

const total = 96;

const lines = [
  { at: '11:24:04', server: 'All', text: '5 servers found', note: '96 GB', copied: 0 },
  { at: '11:24:05', server: 'A1', text: 'Copy started', note: '12 GB', copied: 0 },
  { at: '11:25:40', server: 'A1', text: 'Copy done', note: '1 min 35 s', copied: 12 },
  { at: '11:25:44', server: 'A1', text: 'Copy checked', note: '', copied: 0 },
  { at: '11:25:45', server: 'A2', text: 'Copy started', note: '24 GB', copied: 0 },
  { at: '11:28:55', server: 'A2', text: 'Copy done', note: '3 min 10 s', copied: 24 },
  { at: '11:29:03', server: 'A2', text: 'Copy checked', note: '', copied: 0 },
  { at: '11:29:04', server: 'A4', text: 'Copy started', note: '12 GB', copied: 0 },
  { at: '11:30:39', server: 'A4', text: 'Copy done', note: '1 min 35 s', copied: 12 },
  { at: '11:30:43', server: 'A4', text: 'Copy checked', note: '', copied: 0 },
  { at: '11:30:44', server: 'B2', text: 'Copy started', note: '24 GB', copied: 0 },
  { at: '11:33:54', server: 'B2', text: 'Copy done', note: '3 min 10 s', copied: 24 },
  { at: '11:34:02', server: 'B2', text: 'Copy checked', note: '', copied: 0 },
  { at: '11:34:03', server: 'B4', text: 'Copy started', note: '24 GB', copied: 0 },
  { at: '11:37:13', server: 'B4', text: 'Copy done', note: '3 min 10 s', copied: 24 },
  { at: '11:37:21', server: 'B4', text: 'Copy checked', note: '', copied: 0 },
  { at: '11:37:22', server: 'All', text: '5 servers saved', note: '96 GB', copied: 0 },
];

// `seen` is the last line people have looked at, `followed` says that they were at the end once.
type Log = { count: number; seen: number; atEnd: boolean; followed: boolean };

const firstLog: Log = { count: 14, seen: 11, atEnd: false, followed: false };

const addLine = (log: Log) => {
  const count = log.count + 1;
  return { ...log, count, seen: log.atEnd ? count : log.seen };
};
const moveTo = (log: Log, atEnd: boolean) => ({
  ...log,
  atEnd,
  followed: log.followed || atEnd,
  seen: atEnd ? log.count : log.seen,
});

const viewportOf = (list: HTMLElement | null) =>
  list?.closest<HTMLElement>('[data-slot=scroll-area-viewport]');

const Line = ({ at, server, text, note }: (typeof lines)[number]) => (
  <li className="flex h-6.5 items-center gap-3 px-4">
    <span className="w-16 text-muted-foreground @max-sm:hidden">{at}</span>
    <span className="w-7 text-muted-foreground">{server}</span>
    <span className="min-w-0 flex-1 truncate">{text}</span>
    <span className="text-muted-foreground">{note}</span>
  </li>
);

const State = ({ running, done }: { running: boolean; done: boolean }) => (
  <div aria-live="polite" className="flex items-center gap-2 text-muted-foreground text-sm">
    {done && (
      <>
        <CheckIcon aria-hidden="true" className="size-4 text-success-foreground" />
        Done
      </>
    )}
    {!done && running && (
      <Loader className="flex-row gap-2" label="Running" showLabel size="compact" />
    )}
    {!done && !running && 'Stopped'}
  </div>
);

const NewLines = ({ count, onPress }: { count: number; onPress: () => void }) => (
  <div
    aria-live="polite"
    className="pointer-events-none absolute inset-x-0 bottom-3 flex justify-center"
  >
    {count > 0 && (
      <div className="pointer-events-auto rounded-md bg-background shadow-lg/5">
        <Button onClick={onPress} size="sm" variant="outline">
          <ChevronDownIcon aria-hidden="true" />
          {count} new {count === 1 ? 'line' : 'lines'}
        </Button>
      </div>
    )}
  </div>
);

const useLog = (running: boolean) => {
  const list = useRef<HTMLOListElement>(null);
  const [log, setLog] = useState(firstLog);
  const { count, seen, atEnd, followed } = log;

  // Opens a little above the end, where reading stopped.
  useEffect(() => {
    viewportOf(list.current)?.scrollTo({ top: 20, behavior: 'instant' });
  }, []);

  // New lines come in once people follow the log.
  useEffect(() => {
    if (!running || !followed || count === lines.length) return undefined;
    const next = window.setTimeout(() => setLog(addLine), 3000);
    return () => window.clearTimeout(next);
  }, [running, followed, count]);

  // At the end the view goes along with each new line. Further up it stays where people read.
  useEffect(() => {
    if (!atEnd || seen < count) return;
    const viewport = viewportOf(list.current);
    viewport?.scrollTo({ top: viewport.scrollHeight, behavior: 'instant' });
  }, [atEnd, seen, count]);

  const follow = ({ target }: UIEvent) => {
    if (!(target instanceof HTMLElement)) return;
    const below = target.scrollHeight - target.clientHeight - target.scrollTop;
    setLog((before) => moveTo(before, below < 8));
  };

  const showNew = () => {
    const viewport = viewportOf(list.current);
    setLog({ ...log, seen: count });
    // The button goes away, so the focus moves on to the log.
    viewport?.focus({ preventScroll: true });
    viewport?.scrollTo({ top: viewport.scrollHeight });
  };

  return { list, shown: lines.slice(0, count), unseen: count - seen, follow, showNew };
};

export function ScrollArea18() {
  const [running, setRunning] = useState(true);
  const { list, shown, unseen, follow, showNew } = useLog(running);
  const copied = shown.reduce((sum, line) => sum + line.copied, 0);
  const done = shown.length === lines.length;

  return (
    <Frame className="@container w-full max-w-2xl">
      <FrameHeader className="h-12 flex-row items-center justify-between gap-3 px-4 py-0">
        <FrameTitle>Backup, Dublin</FrameTitle>
        <State done={done} running={running} />
      </FrameHeader>
      <FramePanel className="p-0">
        <ScrollArea
          className="h-66 rounded-[calc(var(--radius-xl)-1px)] motion-safe:**:data-[slot=scroll-area-viewport]:scroll-smooth"
          onScrollCapture={follow}
          scrollFade
        >
          <ol aria-label="Log of the backup" className="py-2 font-mono text-xs" ref={list}>
            {shown.map((line) => (
              <Line key={line.at} {...line} />
            ))}
          </ol>
        </ScrollArea>
        <NewLines count={unseen} onPress={showNew} />
      </FramePanel>
      <FrameFooter className="flex items-center justify-between gap-x-4 gap-y-2 ps-4 pe-1 pt-2 pb-1 @max-sm:flex-wrap">
        <p className="text-muted-foreground text-sm tabular-nums">
          {copied} of {total} GB
        </p>
        <Progress
          aria-label="Backup, Dublin"
          className="min-w-0 flex-1 @max-sm:order-last @max-sm:basis-full @max-sm:pe-3 @max-sm:pb-3"
          getAriaValueText={() => `${copied} of ${total} GB`}
          max={total}
          value={copied}
        >
          <ProgressTrack className="h-2">
            <ProgressIndicator />
          </ProgressTrack>
        </Progress>
        <Button
          className="min-w-17"
          disabled={done}
          onClick={() => setRunning(!running)}
          variant="outline"
        >
          {running ? 'Stop' : 'Go on'}
        </Button>
      </FrameFooter>
    </Frame>
  );
}
