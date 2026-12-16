import { ServerIcon } from 'lucide-react';
import { Avatar, AvatarFallback } from '@/registry/default/ui/avatar';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';
import { Separator } from '@/registry/default/ui/separator';

const people = {
  tim: {
    name: 'Tim Collins',
    initials: 'TC',
    color: 'bg-jade-500/12 text-jade-700 dark:bg-jade-400/16 dark:text-jade-300',
  },
  anton: {
    name: 'Anton Klymko',
    initials: 'AK',
    color: 'bg-citron-400/12 text-citron-700 dark:bg-citron-300/16 dark:text-citron-300',
  },
};

type Entry = { time: string; what: string; who: keyof typeof people | 'sensor' };

const today: Entry[] = [
  { time: '09:25', what: 'Fan 3 changed', who: 'tim' },
  { time: '09:10', what: 'Door opened', who: 'tim' },
];

const earlier: { day: string; entries: Entry[] }[] = [
  {
    day: 'Yesterday, Mon 14 Dec',
    entries: [
      { time: '17:40', what: 'Fan 3 runs slow', who: 'sensor' },
      { time: '16:02', what: '2 servers added', who: 'anton' },
    ],
  },
  {
    day: 'Fri 11 Dec',
    entries: [{ time: '15:20', what: 'Space checked, 34 of 42U', who: 'anton' }],
  },
];

const Mark = ({ who }: Pick<Entry, 'who'>) =>
  who === 'sensor' ? (
    <span className="flex size-6 shrink-0 items-center justify-center">
      <ServerIcon aria-hidden="true" className="size-4" />
    </span>
  ) : (
    <Avatar aria-hidden="true" className="[--avatar-size:--spacing(6)]">
      <AvatarFallback className={`text-[.625rem] ${people[who].color}`}>
        {people[who].initials}
      </AvatarFallback>
    </Avatar>
  );

const Entries = ({ day, entries }: { day: string; entries: Entry[] }) => (
  <ul aria-label={day}>
    {entries.map(({ time, what, who }) => (
      <li className="flex min-h-11 items-center gap-3 py-1 text-sm leading-5" key={time}>
        <span className="w-10 shrink-0 text-muted-foreground tabular-nums">{time}</span>
        <span className="min-w-0 flex-1 font-medium">{what}</span>
        <span className="flex @sm:w-30 shrink-0 items-center gap-2 text-muted-foreground">
          <Mark who={who} />
          <span className="@max-sm:sr-only">{who === 'sensor' ? 'Sensor' : people[who].name}</span>
        </span>
      </li>
    ))}
  </ul>
);

const DayLine = ({ day }: { day: string }) => (
  <p className="flex h-10 items-center gap-3 text-muted-foreground text-xs">
    <Separator className="flex-1" render={<span />} />
    {day}
    <Separator className="flex-1" render={<span />} />
  </p>
);

export function Separator7() {
  return (
    <Frame className="@container w-full max-w-md">
      <FrameHeader className="h-12 flex-row items-center justify-between gap-4 px-4 py-0">
        <FrameTitle>Rack D2, Leeds</FrameTitle>
        <p className="text-muted-foreground text-sm">
          Today<span className="@max-xs:hidden">, Tue 15 Dec</span>
        </p>
      </FrameHeader>
      <FramePanel className="px-4 py-2">
        <Entries day="Today, Tue 15 Dec" entries={today} />
        {earlier.map(({ day, entries }) => (
          <div key={day}>
            <DayLine day={day} />
            <Entries day={day} entries={entries} />
          </div>
        ))}
      </FramePanel>
    </Frame>
  );
}
