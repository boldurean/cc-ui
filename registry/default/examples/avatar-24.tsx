import { Avatar, AvatarFallback } from '@/registry/default/ui/avatar';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';

const person = 'rounded-full';
const supplier = 'rounded-lg border';

const steps = [
  {
    date: '2026-12-10',
    day: '10 Dec',
    name: 'Fergal Coffey',
    initials: 'FC',
    note: 'Ordered 80, all for Dublin',
    shape: person,
    tone: 'bg-ember-400/12 text-ember-700 dark:bg-ember-300/16 dark:text-ember-300',
  },
  {
    date: '2026-12-11',
    day: '11 Dec',
    name: 'Hartmann',
    initials: 'H',
    note: 'Can send 60 now, 20 in January',
    shape: supplier,
    tone: 'bg-muted font-semibold',
  },
  {
    date: '2026-12-14',
    day: '14 Dec',
    name: 'Vasilii Boldurean',
    initials: 'VB',
    note: 'Said yes to both dates',
    shape: person,
    tone: 'bg-cobalt-500/12 text-cobalt-700 dark:bg-cobalt-400/16 dark:text-cobalt-300',
  },
  {
    date: '2026-12-15',
    day: 'Today',
    name: 'Hartmann',
    initials: 'H',
    note: 'Sent the first 60',
    shape: supplier,
    tone: 'bg-muted font-semibold',
  },
];

const Step = ({ date, day, initials, name, note, shape, tone }: (typeof steps)[number]) => (
  <li className="group flex gap-3">
    <div aria-hidden="true" className="flex flex-col items-center gap-1">
      <Avatar className={shape}>
        <AvatarFallback className={tone}>{initials}</AvatarFallback>
      </Avatar>
      <span className="mb-1 min-h-4 w-px flex-1 bg-border group-last:hidden" />
    </div>
    <div className="min-w-0 flex-1">
      <p className="truncate font-medium text-sm leading-5">{name}</p>
      <p className="text-muted-foreground text-xs leading-4">{note}</p>
    </div>
    <time className="shrink-0 text-muted-foreground text-xs leading-5" dateTime={date}>
      {day}
    </time>
  </li>
);

export function Avatar24() {
  return (
    <Frame className="w-full max-w-82">
      <FrameHeader className="h-12 flex-row items-center justify-between px-4 py-0">
        <FrameTitle id="rail-kits">80 rail kits</FrameTitle>
        <p className="text-muted-foreground text-sm tabular-nums">PO-48207</p>
      </FrameHeader>
      <FramePanel className="p-4">
        <ol aria-labelledby="rail-kits">
          {steps.map((step) => (
            <Step key={step.date} {...step} />
          ))}
        </ol>
      </FramePanel>
    </Frame>
  );
}
