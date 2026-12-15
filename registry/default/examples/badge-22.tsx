import { Badge } from '@/registry/default/ui/badge';
import {
  Frame,
  FrameFooter,
  FrameHeader,
  FramePanel,
  FrameTitle,
} from '@/registry/default/ui/frame';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/registry/default/ui/table';

// A color per kind of work, the same on every page.
const kindColors = {
  Build: 'cobalt',
  Repair: 'ember',
  Move: 'jade',
  Check: 'iris',
} as const;

type Job = { name: string; kind: keyof typeof kindColors; site: string; hours: number };

const jobs: Job[] = [
  { name: 'Build rack C3', kind: 'Build', site: 'Dublin', hours: 6 },
  { name: 'Swap two fans in rack D1', kind: 'Repair', site: 'Cork', hours: 2 },
  { name: 'Bring 4 servers to Hall 2', kind: 'Move', site: 'Dublin', hours: 3 },
  { name: 'Test the backup power', kind: 'Check', site: 'Cork', hours: 1 },
  { name: 'Build rack C4', kind: 'Build', site: 'Dublin', hours: 4 },
];

const hoursOf = (list: Job[]) => list.reduce((sum, { hours }) => sum + hours, 0);

const building = hoursOf(jobs.filter(({ kind }) => kind === 'Build'));

const JobRow = ({ job: { name, kind, site, hours } }: { job: Job }) => (
  <TableRow>
    <TableCell className="whitespace-normal font-medium leading-5">{name}</TableCell>
    <TableCell>
      <Badge variant={kindColors[kind]}>{kind}</Badge>
    </TableCell>
    <TableCell className="text-muted-foreground @max-sm:hidden">{site}</TableCell>
    <TableCell className="text-right">{hours}</TableCell>
  </TableRow>
);

export function Badge22() {
  return (
    <Frame className="@container w-full max-w-2xl">
      <FrameHeader className="h-12 flex-row items-center justify-between px-4 py-0">
        <FrameTitle>Work last week</FrameTitle>
        <p className="text-muted-foreground text-sm">{jobs.length} jobs</p>
      </FrameHeader>
      <FramePanel className="overflow-hidden p-0">
        <Table aria-label="Work last week">
          <TableHeader>
            <TableRow>
              <TableHead>Job</TableHead>
              <TableHead>Kind</TableHead>
              <TableHead className="@max-sm:hidden">Site</TableHead>
              <TableHead className="text-right">Hours</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {jobs.map((job) => (
              <JobRow job={job} key={job.name} />
            ))}
          </TableBody>
        </Table>
      </FramePanel>
      <FrameFooter className="flex items-center justify-between gap-4 px-4 py-3 text-sm">
        <p className="text-muted-foreground">{building} hours went into building</p>
        <p className="font-semibold tabular-nums">
          {hoursOf(jobs)}
          <span className="sr-only"> hours in all</span>
        </p>
      </FrameFooter>
    </Frame>
  );
}
