import { CheckIcon } from 'lucide-react';
import {
  Accordion,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from '@/registry/default/ui/accordion';
import { Avatar, AvatarFallback } from '@/registry/default/ui/avatar';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';

type Visit = {
  start: number;
  hours: number;
  what: string;
  place: string;
  state: 'done' | 'now' | 'next';
};
type Day = { name: string; visits: Visit[] };

const today = 'Tue 15';
const dayStart = 8;
const dayHours = 10;

const days: Day[] = [
  {
    name: 'Mon 14',
    visits: [
      { start: 9, hours: 2, what: 'Update a firewall', place: 'Dublin', state: 'done' },
      { start: 13, hours: 3, what: 'Count spare disks', place: 'Dublin', state: 'done' },
    ],
  },
  {
    name: 'Tue 15',
    visits: [
      { start: 9, hours: 1.5, what: 'Swap a disk', place: 'Dublin', state: 'done' },
      { start: 13, hours: 1.5, what: 'Fit a firewall', place: 'Cork', state: 'now' },
      { start: 16, hours: 1, what: 'Check the power', place: 'Cork', state: 'next' },
    ],
  },
  {
    name: 'Wed 16',
    visits: [{ start: 10, hours: 5, what: 'Build a rack', place: 'Cork', state: 'next' }],
  },
  {
    name: 'Thu 17',
    visits: [
      { start: 8.5, hours: 1.5, what: 'Swap a battery', place: 'Dublin', state: 'next' },
      { start: 11, hours: 1, what: 'Check the cables', place: 'Dublin', state: 'next' },
      { start: 14, hours: 3, what: 'Set up a switch', place: 'Dublin', state: 'next' },
    ],
  },
  { name: 'Fri 18', visits: [] },
];

const visitCount = days.reduce((sum, { visits }) => sum + visits.length, 0);

const timeOf = (start: number) => `${Math.floor(start)}:${Number.isInteger(start) ? '00' : '30'}`;

const countOf = (count: number) => {
  if (count === 0) return 'Free';
  return count === 1 ? '1 visit' : `${count} visits`;
};

const looks = {
  done: '',
  now: 'font-medium text-foreground',
  next: 'text-foreground',
};

const marks = {
  done: (
    <>
      <CheckIcon aria-hidden="true" className="size-4" />
      <span className="sr-only">Done</span>
    </>
  ),
  now: (
    <>
      <span aria-hidden="true" className="size-2 rounded-full bg-primary" />
      <span className="sr-only">Now</span>
    </>
  ),
  next: null,
};

// The working day from 8:00 to 18:00. The open day says the same in words.
const Hours = ({ visits, isToday }: { visits: Visit[]; isToday: boolean }) => (
  <span aria-hidden="true" className="relative h-2 min-w-0 flex-1 rounded-full bg-foreground/6">
    {visits.map(({ start, hours }) => (
      <span
        className={`absolute inset-y-0 rounded-full ${isToday ? 'bg-primary' : 'bg-foreground/24'}`}
        key={start}
        style={{
          left: `${((start - dayStart) / dayHours) * 100}%`,
          width: `${(hours / dayHours) * 100}%`,
        }}
      />
    ))}
  </span>
);

const DaySummary = ({ day: { name, visits } }: { day: Day }) => (
  <>
    <span
      aria-current={name === today ? 'date' : undefined}
      className={`w-13 shrink-0 font-medium tabular-nums ${name === today ? 'text-primary' : ''}`}
    >
      {name}
    </span>
    <Hours isToday={name === today} visits={visits} />
    <span className="w-13 shrink-0 text-end font-normal text-muted-foreground tabular-nums">
      {countOf(visits.length)}
    </span>
  </>
);

const VisitRow = ({ visit: { start, what, place, state } }: { visit: Visit }) => (
  <li className="flex min-h-9 items-center gap-3">
    <span className="w-13 shrink-0 tabular-nums">{timeOf(start)}</span>
    <span className={`min-w-0 flex-1 ${looks[state]}`}>{what}</span>
    <span>{place}</span>
    <span className="flex size-4 shrink-0 items-center justify-center">{marks[state]}</span>
  </li>
);

// A free day has nothing to open, so it is a plain row without a chevron.
const DayItem = ({ day }: { day: Day }) => {
  if (day.visits.length === 0)
    return (
      <div className="flex items-center gap-3 py-3.5 ps-4 pe-11 text-sm">
        <DaySummary day={day} />
      </div>
    );

  return (
    <AccordionItem value={day.name}>
      <AccordionTrigger className="items-center gap-3 rounded-xl px-4 py-3.5 *:data-[slot=accordion-indicator]:translate-y-0">
        <DaySummary day={day} />
      </AccordionTrigger>
      <AccordionPanel className="px-4 pb-3">
        <ul>
          {day.visits.map((visit) => (
            <VisitRow key={visit.start} visit={visit} />
          ))}
        </ul>
      </AccordionPanel>
    </AccordionItem>
  );
};

export function Accordion19() {
  return (
    <Frame className="@container w-full max-w-md">
      <FrameHeader className="h-12 flex-row items-center justify-between gap-4 px-4 py-0">
        <div className="flex items-center gap-2">
          <Avatar aria-hidden="true" className="[--avatar-size:--spacing(6)]">
            <AvatarFallback className="bg-jade-500/12 font-semibold text-[.625rem] text-jade-700 dark:bg-jade-400/16 dark:text-jade-300">
              TC
            </AvatarFallback>
          </Avatar>
          <FrameTitle>Tim Collins</FrameTitle>
        </div>
        <p className="text-muted-foreground text-sm tabular-nums">
          {visitCount} visits<span className="@max-2xs:hidden"> this week</span>
        </p>
      </FrameHeader>
      <FramePanel className="p-0">
        <Accordion defaultValue={[today]}>
          {days.map((day) => (
            <DayItem day={day} key={day.name} />
          ))}
        </Accordion>
      </FramePanel>
    </Frame>
  );
}
