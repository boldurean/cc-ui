import { ChevronRightIcon } from 'lucide-react';
import { Avatar, AvatarFallback } from '@/registry/default/ui/avatar';
import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from '@/registry/default/ui/collapsible';

const notes = [
  {
    initials: 'ML',
    name: 'Michael Lever',
    color: 'bg-iris-500/12 text-iris-700 dark:bg-iris-400/16 dark:text-iris-300',
    time: 'Yesterday, 17:40',
    open: true,
    paragraphs: [
      'Four new people start on Monday. Their laptops are on shelf B4, set up and charged.',
      'The docking station at desk 12 loses the second screen. I swapped the cable and it came back for an hour, so I think it is the dock. A new one comes on Thursday.',
      'Please ask Fergal before you order more. There is a better price until Friday, and floor 3 may want the same dock.',
    ],
  },
  {
    initials: 'TC',
    name: 'Tim Collins',
    color: 'bg-jade-500/12 text-jade-700 dark:bg-jade-400/16 dark:text-jade-300',
    time: 'Yesterday, 15:10',
    open: false,
    paragraphs: [
      'The door of rack C2 sticks when the room is warm. Lift it a little while you pull and it opens.',
      'A new hinge is on the way. Until then please leave the key in the box at the desk.',
    ],
  },
  {
    initials: 'VB',
    name: 'Vasilii Boldurean',
    color: 'bg-cobalt-500/12 text-cobalt-700 dark:bg-cobalt-400/16 dark:text-cobalt-300',
    time: 'Yesterday, 9:25',
    open: false,
    paragraphs: [
      'The visitors on Friday need a badge each. There are six of them and they come at 10:00.',
      'They want to see the server room, so please keep the hall free of boxes that morning.',
    ],
  },
  {
    initials: 'FC',
    name: 'Fergal Coffey',
    color: 'bg-ember-400/12 text-ember-700 dark:bg-ember-300/16 dark:text-ember-300',
    time: 'Friday, 16:05',
    open: false,
    paragraphs: [
      'Bills from Northlink now go to the shared inbox, not to one person.',
      'If one still lands on your desk, scan it and send it there the same day.',
    ],
  },
];

const Note = ({ note }: { note: (typeof notes)[number] }) => (
  <li className="border-t first:border-t-0">
    <Collapsible defaultOpen={note.open}>
      <CollapsibleTrigger className="group flex w-full cursor-pointer items-center gap-3 rounded-2xl px-4 py-3 text-start outline-none focus-visible:ring-2 focus-visible:ring-ring">
        <Avatar aria-hidden="true" className="[--avatar-size:--spacing(7)]">
          <AvatarFallback className={`font-semibold text-[.6875rem] ${note.color}`}>
            {note.initials}
          </AvatarFallback>
        </Avatar>
        <span className="flex min-w-0 flex-1 flex-col">
          <span className="font-medium text-sm leading-5">{note.name}</span>
          <span className="truncate text-muted-foreground text-xs leading-4 group-data-panel-open:hidden">
            {note.paragraphs.at(0)}
          </span>
          <span className="hidden text-muted-foreground text-xs leading-4 group-data-panel-open:block">
            {note.time}
          </span>
        </span>
        <ChevronRightIcon
          aria-hidden="true"
          className="size-4 shrink-0 text-muted-foreground transition-transform duration-200 group-data-panel-open:rotate-90 motion-reduce:transition-none"
        />
      </CollapsibleTrigger>
      <CollapsiblePanel>
        <div className="flex flex-col gap-2.5 px-4 pt-0.5 pb-4 text-sm leading-5">
          {note.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </CollapsiblePanel>
    </Collapsible>
  </li>
);

export function Collapsible7() {
  return (
    <div className="w-full max-w-82 rounded-2xl border bg-background shadow-xs/5">
      <div className="flex h-12 items-center justify-between border-b px-4 text-sm">
        <p className="font-semibold">Notes, floor 2</p>
        <p className="text-muted-foreground tabular-nums">
          {notes.length}
          <span className="sr-only"> notes</span>
        </p>
      </div>
      <ul>
        {notes.map((note) => (
          <Note key={note.name} note={note} />
        ))}
      </ul>
    </div>
  );
}
