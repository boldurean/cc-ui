import { Avatar, AvatarFallback } from '@/registry/default/ui/avatar';
import { Card, CardAction, CardHeader, CardPanel, CardTitle } from '@/registry/default/ui/card';

const people = {
  VB: {
    name: 'Vasilii Boldurean',
    tone: 'bg-cobalt-500/12 text-cobalt-700 dark:bg-cobalt-400/16 dark:text-cobalt-300',
  },
  TC: {
    name: 'Tim Collins',
    tone: 'bg-jade-500/12 text-jade-700 dark:bg-jade-400/16 dark:text-jade-300',
  },
  ML: {
    name: 'Michael Lever',
    tone: 'bg-iris-500/12 text-iris-700 dark:bg-iris-400/16 dark:text-iris-300',
  },
  FC: {
    name: 'Fergal Coffey',
    tone: 'bg-ember-400/12 text-ember-700 dark:bg-ember-300/16 dark:text-ember-300',
  },
};

const jobs = [
  { time: '7:30', who: 'TC', what: 'Load the van' },
  { time: '8:00', who: 'ML', what: 'Set up 2 laptops' },
  { time: '9:40', who: 'TC', what: 'Swap a disk in Cork' },
  { time: '10:30', who: 'FC', what: 'Order 12 docking stations' },
  { time: '11:15', who: 'TC', what: 'Build a rack in Dublin' },
  { time: '14:00', who: 'VB', what: 'Show Hall 1 to a customer' },
] as const;

const JobRow = ({ time, what, who }: (typeof jobs)[number]) => {
  const { name, tone } = people[who];

  return (
    <li className="flex h-10 items-center gap-3 border-t px-5 text-sm">
      <Avatar aria-hidden="true" className="[--avatar-size:--spacing(6)]">
        <AvatarFallback className={`font-semibold text-[.5625rem] ${tone}`}>{who}</AvatarFallback>
      </Avatar>
      <span className="min-w-0 flex-1 truncate">
        <span className="sr-only">{name}: </span>
        {what}
      </span>
      <time className="shrink-0 text-muted-foreground tabular-nums">{time}</time>
    </li>
  );
};

export function Avatar23() {
  return (
    <Card className="w-full max-w-82">
      <CardHeader>
        <CardTitle id="jobs-today">Today</CardTitle>
        <CardAction className="text-muted-foreground text-sm">{jobs.length} jobs</CardAction>
      </CardHeader>
      <CardPanel className="px-0 pb-1">
        <ol aria-labelledby="jobs-today">
          {jobs.map((job) => (
            <JobRow key={job.time} {...job} />
          ))}
        </ol>
      </CardPanel>
    </Card>
  );
}
