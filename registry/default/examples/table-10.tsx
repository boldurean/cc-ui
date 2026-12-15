import { Avatar, AvatarFallback } from '@/registry/default/ui/avatar';
import { Badge } from '@/registry/default/ui/badge';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/registry/default/ui/table';

const people = {
  Vasilii: {
    initials: 'VB',
    color: 'bg-cobalt-500/12 text-cobalt-700 dark:bg-cobalt-400/16 dark:text-cobalt-300',
  },
  Tim: {
    initials: 'TC',
    color: 'bg-jade-500/12 text-jade-700 dark:bg-jade-400/16 dark:text-jade-300',
  },
  Michael: {
    initials: 'ML',
    color: 'bg-iris-500/12 text-iris-700 dark:bg-iris-400/16 dark:text-iris-300',
  },
};

const days = [
  {
    name: 'Today',
    changes: [
      {
        time: '14:10',
        who: 'Tim',
        did: 'moved 40 cables to',
        what: 'Cork',
        kind: 'Moved',
        tone: 'azure',
      },
      {
        time: '11:02',
        who: 'Vasilii',
        did: 'counted shelf',
        what: 'B4',
        kind: 'Counted',
        tone: 'iris',
      },
      {
        time: '8:31',
        who: 'Michael',
        did: 'wrote off 3 docks:',
        what: 'broken in the truck',
        kind: 'Written off',
        tone: 'error',
      },
    ],
  },
  {
    name: 'Yesterday',
    changes: [
      {
        time: '16:45',
        who: 'Vasilii',
        did: 'received 120 cables from',
        what: 'Hartmann',
        kind: 'Received',
        tone: 'success',
      },
    ],
  },
] as const;

type Change = (typeof days)[number]['changes'][number];

const ChangeRow = ({ time, who, did, what, kind, tone }: Change) => (
  <TableRow>
    <TableCell className="whitespace-normal">
      <div className="flex items-center gap-3">
        <Avatar aria-hidden="true" className="[--avatar-size:--spacing(7)]">
          <AvatarFallback className={`text-[.625rem] ${people[who].color}`}>
            {people[who].initials}
          </AvatarFallback>
        </Avatar>
        <p className="text-muted-foreground leading-5">
          <span className="font-medium text-foreground">{who}</span> {did}{' '}
          <span className="font-medium text-foreground">{what}</span>
        </p>
      </div>
    </TableCell>
    <TableCell className="@max-md:hidden text-right">
      <Badge variant={tone}>{kind}</Badge>
    </TableCell>
    <TableCell className="w-16 text-right text-muted-foreground">{time}</TableCell>
  </TableRow>
);

export function Table10() {
  return (
    <Frame className="@container w-full max-w-2xl">
      {days.map(({ name, changes }) => (
        <section aria-label={name} key={name}>
          <FrameHeader className="h-11 flex-row items-center justify-between px-4 py-0">
            <FrameTitle>{name}</FrameTitle>
            <p className="text-muted-foreground text-sm">
              {changes.length} {changes.length === 1 ? 'change' : 'changes'}
            </p>
          </FrameHeader>
          <FramePanel className="overflow-hidden p-0">
            <Table aria-label={`Changes, ${name.toLowerCase()}`}>
              <TableHeader className="sr-only">
                <TableRow>
                  <TableHead>Change</TableHead>
                  <TableHead className="@max-md:hidden">Kind</TableHead>
                  <TableHead>Time</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {changes.map((change) => (
                  <ChangeRow key={change.time} {...change} />
                ))}
              </TableBody>
            </Table>
          </FramePanel>
        </section>
      ))}
    </Frame>
  );
}
