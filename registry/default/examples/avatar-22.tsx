import { Avatar, AvatarFallback, AvatarGroup } from '@/registry/default/ui/avatar';
import { Badge } from '@/registry/default/ui/badge';
import {
  Frame,
  FrameFooter,
  FrameHeader,
  FramePanel,
  FrameTitle,
} from '@/registry/default/ui/frame';

const people = [
  {
    name: 'Tim Collins',
    short: 'Tim',
    initials: 'TC',
    edits: '40',
    color: 'jade',
    line: 'border-jade-500 dark:border-jade-400',
    tone: 'bg-jade-500/12 text-jade-700 dark:bg-jade-400/16 dark:text-jade-300',
  },
  {
    name: 'Michael Lever',
    short: 'Michael',
    initials: 'ML',
    edits: '34–37',
    color: 'iris',
    line: 'border-iris-500 dark:border-iris-400',
    tone: 'bg-iris-500/12 text-iris-700 dark:bg-iris-400/16 dark:text-iris-300',
  },
  {
    name: 'Fergal Coffey',
    short: 'Fergal',
    initials: 'FC',
    edits: null,
    color: 'ember',
    line: 'border-ember-500 dark:border-ember-400',
    tone: 'bg-ember-400/12 text-ember-700 dark:bg-ember-300/16 dark:text-ember-300',
  },
] as const;

const units = [
  { unit: '42', name: 'Core switch, 48 ports' },
  { unit: '41', name: 'Firewall' },
  { unit: '40', name: 'Rack server, 1U' },
  { unit: '38–39', name: 'Rack server, 2U' },
  { unit: '34–37', name: 'GPU server, 4U' },
];

const UnitRow = ({ name, unit }: (typeof units)[number]) => {
  const editor = people.find(({ edits }) => edits === unit);

  return (
    <li className="flex h-10 items-center border-t ps-4 pe-1 text-sm first:border-t-0">
      <span className="w-12 shrink-0 text-muted-foreground tabular-nums">
        <span className="sr-only">Unit </span>
        {unit}
      </span>
      <span
        className={`flex h-8 min-w-0 flex-1 items-center justify-between gap-2 rounded-md border-2 ps-2 pe-1 ${editor?.line ?? 'border-transparent'}`}
      >
        <span className="truncate">{name}</span>
        {editor ? (
          <Badge variant={editor.color}>
            {editor.short}
            <span className="sr-only"> edits this</span>
          </Badge>
        ) : null}
      </span>
    </li>
  );
};

const Viewers = () => (
  <AvatarGroup topmost="last">
    {people.map(({ initials, name, tone }) => (
      <Avatar key={initials}>
        <AvatarFallback className={tone}>
          <span aria-hidden="true">{initials}</span>
          <span className="sr-only">{name}</span>
        </AvatarFallback>
      </Avatar>
    ))}
  </AvatarGroup>
);

export function Avatar22() {
  return (
    <Frame className="w-full max-w-82">
      <FrameHeader className="h-12 flex-row items-center justify-between ps-4 pe-2.5 py-0">
        <FrameTitle id="plan-a4">Plan of rack A4</FrameTitle>
        <Viewers />
      </FrameHeader>
      <FramePanel className="overflow-hidden p-0">
        <ul aria-labelledby="plan-a4">
          {units.map((unit) => (
            <UnitRow key={unit.unit} {...unit} />
          ))}
        </ul>
      </FramePanel>
      <FrameFooter className="px-4 pt-2.5 pb-2 text-muted-foreground text-sm">
        {people.length} others here, {people.filter(({ edits }) => edits !== null).length} of them
        edit
      </FrameFooter>
    </Frame>
  );
}
