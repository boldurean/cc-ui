'use client';

import {
  AlertDialog,
  AlertDialogClose,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogPopup,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/registry/default/ui/alert-dialog';
import { Avatar, AvatarFallback } from '@/registry/default/ui/avatar';
import { Button } from '@/registry/default/ui/button';
import {
  Select,
  SelectItem,
  SelectPopup,
  SelectTrigger,
  SelectValue,
} from '@/registry/default/ui/select';

const people = {
  Vasilii: {
    initials: 'VB',
    color: 'bg-cobalt-500/12 text-cobalt-700 dark:bg-cobalt-400/16 dark:text-cobalt-300',
  },
  Michael: {
    initials: 'ML',
    color: 'bg-iris-500/12 text-iris-700 dark:bg-iris-400/16 dark:text-iris-300',
  },
  Anthony: {
    initials: 'AQ',
    color: 'bg-azure-500/12 text-azure-700 dark:bg-azure-400/16 dark:text-azure-300',
  },
  Anton: {
    initials: 'AK',
    color: 'bg-citron-400/12 text-citron-700 dark:bg-citron-300/16 dark:text-citron-300',
  },
};

type Name = keyof typeof people;
type Job = { title: string; place: string; person: Name };

const names = Object.keys(people) as Name[];

const jobs: Job[] = [
  { title: 'Swap a broken disk', place: 'Dublin, 7:30', person: 'Vasilii' },
  { title: 'Build rack A4', place: 'Dublin, 11:15', person: 'Vasilii' },
  { title: 'Set up a laptop', place: 'Cork, 15:00', person: 'Michael' },
];

const Person = ({ name }: { name: Name }) => {
  const { initials, color } = people[name];

  return (
    <span className="flex items-center gap-2">
      <Avatar aria-hidden="true" className="[--avatar-size:--spacing(6)]">
        <AvatarFallback className={`text-[.625rem] ${color}`}>{initials}</AvatarFallback>
      </Avatar>
      {name}
    </span>
  );
};

const JobRow = ({ title, place, person }: Job) => (
  <li className="flex items-center gap-2 border-t py-2 ps-3 first:border-t-0">
    <div className="min-w-0 flex-1">
      <p className="font-medium text-sm leading-5">{title}</p>
      <p className="text-muted-foreground text-xs leading-4">{place}</p>
    </div>
    <Select defaultValue={person}>
      <SelectTrigger
        aria-label={`Who does it: ${title}`}
        className="w-36 border-transparent bg-transparent shadow-none before:hidden dark:bg-transparent"
      >
        <SelectValue>{(name: Name) => <Person name={name} />}</SelectValue>
      </SelectTrigger>
      <SelectPopup>
        {names.map((name) => (
          <SelectItem key={name} value={name}>
            <Person name={name} />
          </SelectItem>
        ))}
      </SelectPopup>
    </Select>
  </li>
);

export function AlertDialog9() {
  return (
    <AlertDialog>
      <AlertDialogTrigger render={<Button variant="outline" />}>Change team…</AlertDialogTrigger>
      <AlertDialogPopup className="sm:max-w-96">
        <AlertDialogHeader className="pb-4">
          <AlertDialogTitle>Move Tim to another team?</AlertDialogTitle>
          <AlertDialogDescription>
            Tim Collins starts with the network team tomorrow. These people take over the three jobs
            for that day.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <ul className="mx-6 mb-6 rounded-lg border">
          {jobs.map((job) => (
            <JobRow key={job.title} {...job} />
          ))}
        </ul>
        <AlertDialogFooter>
          <AlertDialogClose render={<Button variant="outline" />}>Not yet</AlertDialogClose>
          <AlertDialogClose render={<Button />}>Move Tim</AlertDialogClose>
        </AlertDialogFooter>
      </AlertDialogPopup>
    </AlertDialog>
  );
}
