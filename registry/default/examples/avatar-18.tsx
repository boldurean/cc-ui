import { Avatar, AvatarFallback } from '@/registry/default/ui/avatar';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';

const people = [
  {
    name: 'Vasilii Boldurean',
    initials: 'VB',
    tone: 'bg-cobalt-500/12 text-cobalt-700 dark:bg-cobalt-400/16 dark:text-cobalt-300',
    note: 'Site lead',
    time: 'Until 16:00',
    here: true,
  },
  {
    name: 'Tim Collins',
    initials: 'TC',
    tone: 'bg-jade-500/12 text-jade-700 dark:bg-jade-400/16 dark:text-jade-300',
    note: 'At a customer in Cork',
    time: 'Until 17:30',
    here: true,
  },
  {
    name: 'Michael Lever',
    initials: 'ML',
    tone: 'bg-iris-500/12 text-iris-700 dark:bg-iris-400/16 dark:text-iris-300',
    note: 'Service desk',
    time: 'Until 22:00',
    here: true,
  },
  {
    name: 'Fergal Coffey',
    initials: 'FC',
    tone: 'bg-ember-400/12 text-ember-700 dark:bg-ember-300/16 dark:text-ember-300',
    note: 'Purchasing',
    time: 'Left at 14:00',
    here: false,
  },
];

type Person = (typeof people)[number];

const OnShiftDot = () => (
  <span className="absolute -end-0.5 -bottom-0.5 size-3 rounded-full border-2 border-background bg-success">
    <span className="sr-only">On shift now</span>
  </span>
);

const PersonRow = ({ here, initials, name, note, time, tone }: Person) => (
  <li className="flex items-center gap-3 border-t px-4 py-3 first:border-t-0">
    <span className="relative flex">
      <Avatar aria-hidden="true">
        <AvatarFallback className={tone}>{initials}</AvatarFallback>
      </Avatar>
      {here ? <OnShiftDot /> : null}
    </span>
    <div className="min-w-0 flex-1">
      <p
        className={`truncate font-medium text-sm leading-5 ${here ? '' : 'text-muted-foreground'}`}
      >
        {name}
      </p>
      <p className="truncate text-muted-foreground text-xs leading-4">{note}</p>
    </div>
    <p className="shrink-0 text-muted-foreground text-xs tabular-nums">{time}</p>
  </li>
);

export function Avatar18() {
  return (
    <Frame className="w-full max-w-82">
      <FrameHeader className="h-12 flex-row items-center justify-between px-4 py-0">
        <FrameTitle id="on-shift">On shift, Dublin</FrameTitle>
        <p className="text-muted-foreground text-sm tabular-nums">
          {people.filter(({ here }) => here).length} of {people.length}
        </p>
      </FrameHeader>
      <FramePanel className="overflow-hidden p-0">
        <ul aria-labelledby="on-shift">
          {people.map((person) => (
            <PersonRow key={person.initials} {...person} />
          ))}
        </ul>
      </FramePanel>
    </Frame>
  );
}
