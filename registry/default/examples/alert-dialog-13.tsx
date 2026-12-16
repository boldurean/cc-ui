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
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/registry/default/ui/table';

const authors = [
  {
    name: 'Tim',
    initials: 'TC',
    color: 'bg-jade-500/12 text-jade-700 dark:bg-jade-400/16 dark:text-jade-300',
  },
  {
    name: 'You',
    initials: 'VB',
    color: 'bg-cobalt-500/12 text-cobalt-700 dark:bg-cobalt-400/16 dark:text-cobalt-300',
  },
];

const lines = [
  { name: 'Arrives', tim: 'Thu 17 Dec', you: 'Fri 18 Dec' },
  { name: 'Pallets', tim: '3', you: '2' },
  { name: 'Door', tim: '2', you: '4' },
];

const Versions = () => (
  <Table aria-label="Both versions of PO-48213" className="table-fixed">
    <TableHeader>
      <TableRow className="hover:bg-transparent!">
        <TableHead className="h-9 px-0 font-normal text-xs" scope="col">
          PO-48213
        </TableHead>
        {authors.map(({ name, initials, color }) => (
          <TableHead className="h-9 px-0 text-foreground" key={name} scope="col">
            <span className="flex items-center gap-1.5">
              <Avatar aria-hidden="true" className="[--avatar-size:--spacing(5)]">
                <AvatarFallback className={`text-[.5rem] ${color}`}>{initials}</AvatarFallback>
              </Avatar>
              {name}
            </span>
          </TableHead>
        ))}
      </TableRow>
    </TableHeader>
    <TableBody>
      {lines.map(({ name, tim, you }) => (
        <TableRow className="hover:bg-transparent!" key={name}>
          <TableHead className="h-9 px-0 font-normal" scope="row">
            {name}
          </TableHead>
          <TableCell className="px-0">{tim}</TableCell>
          <TableCell className="px-0">{you}</TableCell>
        </TableRow>
      ))}
    </TableBody>
  </Table>
);

export function AlertDialog13() {
  return (
    <AlertDialog>
      <AlertDialogTrigger render={<Button variant="outline" />}>
        Save delivery note…
      </AlertDialogTrigger>
      <AlertDialogPopup className="sm:max-w-96">
        <AlertDialogHeader className="pb-3">
          <AlertDialogTitle>Replace Tim’s version?</AlertDialogTitle>
          <AlertDialogDescription>
            Tim Collins saved this delivery note 4 minutes ago, while you had it open.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <div className="px-6 pb-5">
          <Versions />
        </div>
        <AlertDialogFooter className="sm:*:flex-1">
          {/* First in the code, so the focus starts here and an early Enter replaces nothing. */}
          <AlertDialogClose render={<Button className="order-1" />}>
            Keep Tim’s version
          </AlertDialogClose>
          <AlertDialogClose render={<Button variant="destructive-outline" />}>
            Replace with mine
          </AlertDialogClose>
        </AlertDialogFooter>
      </AlertDialogPopup>
    </AlertDialog>
  );
}
