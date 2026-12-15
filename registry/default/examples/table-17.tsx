import { Avatar, AvatarFallback } from '@/registry/default/ui/avatar';
import { Badge } from '@/registry/default/ui/badge';
import { Button } from '@/registry/default/ui/button';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/registry/default/ui/table';

const people = [
  {
    name: 'Vasilii Boldurean',
    email: 'vasilii@example.com',
    role: 'Site lead',
    state: 'On shift',
    dot: 'bg-success',
    initials: 'VB',
    color: 'bg-cobalt-500/12 text-cobalt-700 dark:bg-cobalt-400/16 dark:text-cobalt-300',
  },
  {
    name: 'Tim Collins',
    email: 'tim.collins@example.com',
    role: 'Field engineer',
    state: 'On shift',
    dot: 'bg-success',
    initials: 'TC',
    color: 'bg-jade-500/12 text-jade-700 dark:bg-jade-400/16 dark:text-jade-300',
  },
  {
    name: 'Michael Lever',
    email: 'michael.lever@example.com',
    role: 'Service desk',
    state: 'Back at 14:00',
    dot: 'bg-muted-foreground/50',
    initials: 'ML',
    color: 'bg-iris-500/12 text-iris-700 dark:bg-iris-400/16 dark:text-iris-300',
  },
  {
    name: 'Fergal Coffey',
    email: 'fergal.coffey@example.com',
    role: 'Purchasing',
    state: 'Invited',
    dot: 'bg-warning',
    initials: 'FC',
    color: 'bg-ember-400/12 text-ember-700 dark:bg-ember-300/16 dark:text-ember-300',
  },
];

// With a mouse or a keyboard the button lies over the state and shows on hover and on focus. A
// touch screen has no hover, so there the button always shows.
const StateCell = ({ name, state, dot }: (typeof people)[number]) => (
  <TableCell className="relative w-32">
    <div className="flex items-center justify-between gap-4">
      <span className="flex items-center gap-2 transition-opacity [@media(hover:hover)]:group-hover:opacity-0 [@media(hover:hover)]:group-focus-within:opacity-0 [@media(hover:none)]:@max-md:sr-only">
        <span aria-hidden="true" className={`size-1.5 rounded-full ${dot}`} />
        {state}
      </span>
      <Button
        aria-label={`Message ${name}`}
        className="transition-opacity [@media(hover:hover)]:absolute [@media(hover:hover)]:end-3 [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover:opacity-100 [@media(hover:hover)]:group-focus-within:opacity-100"
        size="sm"
        variant="outline"
      >
        Message
      </Button>
    </div>
  </TableCell>
);

export function Table17() {
  return (
    <Frame className="@container w-full max-w-2xl">
      <FrameHeader className="h-12 flex-row items-center gap-2 ps-4 pe-2 py-0">
        <FrameTitle>Dublin</FrameTitle>
        <Badge aria-label={`${people.length} people`} variant="secondary">
          {people.length}
        </Badge>
        <Button className="ms-auto" size="sm" variant="outline">
          Invite
        </Button>
      </FrameHeader>
      <FramePanel className="overflow-hidden p-0">
        <Table aria-label="People in Dublin">
          <TableHeader className="sr-only">
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead className="@max-md:hidden">Role</TableHead>
              <TableHead>State</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {people.map((person) => (
              <TableRow className="group" key={person.email}>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <Avatar aria-hidden="true" className="@max-sm:hidden">
                      <AvatarFallback className={person.color}>{person.initials}</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-medium leading-5">{person.name}</p>
                      <p className="@max-sm:max-w-32 truncate text-muted-foreground text-xs leading-4">
                        {person.email}
                      </p>
                    </div>
                  </div>
                </TableCell>
                <TableCell className="@max-md:hidden text-muted-foreground">
                  {person.role}
                </TableCell>
                <StateCell {...person} />
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </FramePanel>
    </Frame>
  );
}
