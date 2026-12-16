import { Avatar, AvatarFallback, AvatarGroup } from '@/registry/default/ui/avatar';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';
import {
  PreviewCard,
  PreviewCardPopup,
  PreviewCardTrigger,
} from '@/registry/default/ui/preview-card';

const linkClassName =
  'rounded-sm text-primary underline decoration-primary/40 underline-offset-4 outline-none hover:decoration-primary focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 focus-visible:ring-offset-background data-popup-open:decoration-primary';

const jobs = [
  { date: '2026-12-17', day: 17, weekday: 'Thu', name: 'Clean the air filters' },
  {
    date: '2026-12-20',
    day: 20,
    weekday: 'Sun',
    name: 'Replace core switch',
    href: '#replace-core-switch',
  },
  { date: '2026-12-22', day: 22, weekday: 'Tue', name: 'Test the backup power' },
  { date: '2026-12-28', day: 28, weekday: 'Mon', name: 'Count the spare parts' },
];

const people = [
  {
    name: 'Anton Klymko',
    initials: 'AK',
    tone: 'bg-citron-400/12 text-citron-700 dark:bg-citron-300/16 dark:text-citron-300',
  },
  {
    name: 'Tim Collins',
    initials: 'TC',
    tone: 'bg-jade-500/12 text-jade-700 dark:bg-jade-400/16 dark:text-jade-300',
  },
];

// In minutes: the work takes three hours, and the network goes off one hour in.
const work = { length: 180, offAfter: 60, offFor: 20 };

const toPercent = (minutes: number) => `${(minutes / work.length) * 100}%`;

const WorkWindow = () => (
  <div className="flex flex-col gap-1.5">
    <div aria-hidden="true" className="relative h-2 rounded-full bg-input">
      <span
        className="absolute inset-y-0 rounded-full bg-warning"
        style={{ insetInlineStart: toPercent(work.offAfter), width: toPercent(work.offFor) }}
      />
    </div>
    <p className="text-warning-foreground">
      About {work.offFor} minutes without network
      <span className="sr-only">, from 03:00</span>
    </p>
  </div>
);

const ChangeCard = () => (
  <div className="flex flex-col gap-3">
    <div>
      <p className="font-semibold text-base leading-5">Core switch in Hall 2, Dublin</p>
      <p className="text-muted-foreground tabular-nums">Sunday, 02:00 – 05:00</p>
    </div>
    <WorkWindow />
    <div className="flex items-center gap-2.5 border-t pt-3">
      <AvatarGroup aria-hidden="true" className="[--avatar-size:--spacing(6)]">
        {people.map(({ name, initials, tone }) => (
          <Avatar key={name}>
            <AvatarFallback className={`text-[.5625rem] ${tone}`}>{initials}</AvatarFallback>
          </Avatar>
        ))}
      </AvatarGroup>
      <p>{people.map(({ name }) => name).join(' and ')}</p>
    </div>
  </div>
);

const ChangeLink = ({ href, name }: { href: string; name: string }) => (
  <PreviewCard>
    <PreviewCardTrigger className={linkClassName} href={href}>
      {name}
    </PreviewCardTrigger>
    <PreviewCardPopup align="start" className="w-76" sideOffset={8}>
      <ChangeCard />
    </PreviewCardPopup>
  </PreviewCard>
);

export function PreviewCard15() {
  return (
    <Frame className="w-full max-w-md">
      <FrameHeader className="h-12 flex-row items-center justify-between gap-3 px-4 py-0">
        <FrameTitle>Planned work</FrameTitle>
        <p className="text-muted-foreground text-sm">December</p>
      </FrameHeader>
      <FramePanel className="p-0 text-sm">
        <ul aria-label="Planned work">
          {jobs.map(({ date, day, weekday, name, href }) => (
            <li
              className="flex min-h-15 items-center gap-4 border-t px-4 py-2 first:border-t-0"
              key={date}
            >
              <time className="flex w-7 shrink-0 flex-col items-center" dateTime={date}>
                <span className="font-semibold text-lg leading-5 tabular-nums">{day}</span>
                <span className="text-muted-foreground text-xs leading-4">{weekday}</span>
              </time>
              {href === undefined ? name : <ChangeLink href={href} name={name} />}
            </li>
          ))}
        </ul>
      </FramePanel>
    </Frame>
  );
}
