import { ClockIcon } from 'lucide-react';
import { Avatar, AvatarFallback } from '@/registry/default/ui/avatar';
import { Badge } from '@/registry/default/ui/badge';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';
import {
  PreviewCard,
  PreviewCardPopup,
  PreviewCardTrigger,
} from '@/registry/default/ui/preview-card';

const linkClassName =
  'rounded-sm text-primary underline decoration-primary/40 underline-offset-4 outline-none hover:decoration-primary focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 focus-visible:ring-offset-background data-popup-open:decoration-primary';

const michael = {
  name: 'Michael Lever',
  initials: 'ML',
  tone: 'bg-iris-500/12 text-iris-700 dark:bg-iris-400/16 dark:text-iris-300',
};

const tim = {
  name: 'Tim Collins',
  initials: 'TC',
  tone: 'bg-jade-500/12 text-jade-700 dark:bg-jade-400/16 dark:text-jade-300',
};

const people = [
  { person: michael, part: 'opened it, 08:15' },
  { person: tim, part: 'works on it' },
];

const TicketCard = () => (
  <div className="flex flex-col gap-3">
    <div className="flex items-start justify-between gap-3">
      <div>
        <p className="font-semibold text-base leading-5">Switch down in Hall 2</p>
        <p className="text-muted-foreground">T-2044</p>
      </div>
      <Badge variant="error">High</Badge>
    </div>
    <ul className="flex flex-col gap-2">
      {people.map(({ person: { name, initials, tone }, part }) => (
        <li className="flex items-center gap-2" key={name}>
          <Avatar aria-hidden="true" className="[--avatar-size:--spacing(5)]">
            <AvatarFallback className={`text-[.5rem] ${tone}`}>{initials}</AvatarFallback>
          </Avatar>
          <span className="min-w-0 flex-1">{name}</span>
          <span className="text-muted-foreground text-xs tabular-nums">{part}</span>
        </li>
      ))}
    </ul>
    <p className="flex items-center gap-2 border-t pt-3">
      <span className="flex w-5 justify-center">
        <ClockIcon aria-hidden="true" className="size-4 text-muted-foreground" />
      </span>
      Waits for a part, SW-480
    </p>
  </div>
);

export function PreviewCard11() {
  return (
    <Frame className="w-full max-w-82">
      <FrameHeader className="h-12 flex-row items-center justify-between gap-3 px-4 py-0">
        <FrameTitle>Handover</FrameTitle>
        <p className="text-muted-foreground text-sm tabular-nums">Today, 13:00</p>
      </FrameHeader>
      <FramePanel className="flex flex-col gap-3 p-4 text-sm">
        <div className="flex items-center gap-2 font-medium">
          <Avatar aria-hidden="true" className="[--avatar-size:--spacing(6)]">
            <AvatarFallback className={`text-[.5625rem] ${michael.tone}`}>
              {michael.initials}
            </AvatarFallback>
          </Avatar>
          {michael.name}
        </div>
        <div className="flex flex-col gap-1">
          <p>Both halls are quiet.</p>
          <p>
            <PreviewCard>
              <PreviewCardTrigger className={linkClassName} href="#t-2044">
                T-2044
              </PreviewCardTrigger>
              <PreviewCardPopup align="start" sideOffset={8}>
                <TicketCard />
              </PreviewCardPopup>
            </PreviewCard>{' '}
            is the only one still open.
          </p>
        </div>
      </FramePanel>
    </Frame>
  );
}
