'use client';

import { CheckIcon, EllipsisIcon } from 'lucide-react';
import { type FormEvent, useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import {
  ContextMenu,
  ContextMenuItem,
  ContextMenuLinkItem,
  ContextMenuPopup,
  ContextMenuSeparator,
  ContextMenuTrigger,
} from '@/registry/default/ui/context-menu';
import {
  Dialog,
  DialogClose,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogPanel,
  DialogPopup,
  DialogTitle,
} from '@/registry/default/ui/dialog';
import { Form } from '@/registry/default/ui/form';
import { Label } from '@/registry/default/ui/label';
import { Menu, MenuPopup, MenuTrigger } from '@/registry/default/ui/menu';
import { Radio, RadioGroup } from '@/registry/default/ui/radio-group';

type Visit = {
  id: string;
  time: string;
  work: string;
  rack: string;
  hall: string;
  isDone?: boolean;
};

const firstVisits: Visit[] = [
  { id: 'disk', time: '09:30', work: 'Swap a disk', rack: 'Rack B2', hall: 'Hall 1' },
  { id: 'firewall', time: '11:00', work: 'Fit a firewall', rack: 'Rack D1', hall: 'Hall 2' },
  { id: 'power', time: '14:00', work: 'Check the power', rack: 'Rack A4', hall: 'Hall 2' },
];

const slots = ['12:30', '15:30', '16:30', '17:30'];

const shortTime = (time: string) => time.replace(/^0/, '');

// This scene is a phone on any screen, so the items keep their size for fingers.
const touchItem = 'sm:min-h-8 sm:text-base';

type ActionsProps = {
  visit: Visit;
  onCall: () => void;
  onMove: () => void;
  onTurn: () => void;
};

// One list for both menus: the items of a context menu are the items of a menu.
const VisitActions = ({ visit, onCall, onMove, onTurn }: ActionsProps) => (
  <>
    <ContextMenuLinkItem className={touchItem} href={`#route-${visit.id}`}>
      Open the route
    </ContextMenuLinkItem>
    <ContextMenuItem className={touchItem} onClick={onCall}>
      Call the site
    </ContextMenuItem>
    {!visit.isDone && (
      <ContextMenuItem className={touchItem} onClick={onMove}>
        Move the visit…
      </ContextMenuItem>
    )}
    <ContextMenuSeparator />
    <ContextMenuItem className={touchItem} onClick={onTurn}>
      {visit.isDone ? 'Mark as not done' : 'Mark as done'}
    </ContextMenuItem>
  </>
);

// The same actions for people who don't know that they can press and hold.
const MoreButton = (props: ActionsProps) => (
  <Menu>
    <MenuTrigger
      render={
        <Button
          aria-label={`Actions for ${props.visit.work}`}
          className="absolute end-3 top-1/2 -translate-y-1/2 text-muted-foreground"
          size="icon"
          variant="ghost"
        />
      }
    >
      <EllipsisIcon aria-hidden="true" />
    </MenuTrigger>
    <MenuPopup align="end" className="w-50">
      <VisitActions {...props} />
    </MenuPopup>
  </Menu>
);

const VisitRow = (props: ActionsProps) => {
  const { time, work, rack, hall, isDone } = props.visit;

  return (
    <li className="relative border-t has-data-popup-open:bg-primary/4">
      <ContextMenu>
        <ContextMenuTrigger className="flex select-none items-center gap-3 py-3 ps-5 pe-14">
          <p className="w-11 shrink-0 text-muted-foreground tabular-nums">{shortTime(time)}</p>
          <div className={isDone ? 'text-muted-foreground' : undefined}>
            <p className="font-medium leading-5">{work}</p>
            <p className="flex items-center gap-1 text-muted-foreground text-xs leading-4">
              {isDone && (
                <>
                  <CheckIcon aria-hidden="true" className="size-3.5 text-success-foreground" />
                  <span>Done,</span>
                </>
              )}
              {rack}, {hall}
            </p>
          </div>
        </ContextMenuTrigger>
        <ContextMenuPopup aria-label={`Actions for ${work}`} className="w-50">
          <VisitActions {...props} />
        </ContextMenuPopup>
      </ContextMenu>
      <MoreButton {...props} />
    </li>
  );
};

type MoveFormProps = { taken: string[]; onMove: (time: string) => void };

// The free times stay as they were when the dialog opened, so the list is still while it closes.
const MoveForm = ({ taken, onMove }: MoveFormProps) => {
  const [free] = useState(() => slots.filter((slot) => !taken.includes(slot)));
  const [time, setTime] = useState(free.at(0) ?? '');

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onMove(time);
  };

  return (
    <Form className="contents" onSubmit={submit}>
      <DialogPanel>
        <RadioGroup
          aria-label="New time"
          onValueChange={(value) => setTime(String(value))}
          value={time}
        >
          {free.map((slot) => (
            <Label className="tabular-nums" key={slot}>
              <Radio value={slot} />
              {slot}
            </Label>
          ))}
        </RadioGroup>
      </DialogPanel>
      <DialogFooter>
        <DialogClose render={<Button variant="ghost" />}>Cancel</DialogClose>
        <Button type="submit">Move visit</Button>
      </DialogFooter>
    </Form>
  );
};

type MoveDialogProps = MoveFormProps & {
  visit?: Visit;
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
};

const MoveDialog = ({ visit, isOpen, onOpenChange, ...props }: MoveDialogProps) => (
  <Dialog onOpenChange={onOpenChange} open={isOpen}>
    <DialogPopup className="sm:max-w-sm" showCloseButton={false}>
      <DialogHeader>
        <DialogTitle>Move the visit</DialogTitle>
        <DialogDescription>{visit?.work}, today. These times are free.</DialogDescription>
      </DialogHeader>
      <MoveForm {...props} />
    </DialogPopup>
  </Dialog>
);

export function ContextMenu22() {
  const [visits, setVisits] = useState(firstVisits);
  const [movedId, setMovedId] = useState('');
  const [isMoving, setIsMoving] = useState(false);
  const [note, setNote] = useState('Press and hold a visit, or press ⋯');
  const moved = visits.find(({ id }) => id === movedId);
  const open = visits.filter(({ isDone }) => !isDone).length;
  const inOrder = visits.toSorted((one, other) => one.time.localeCompare(other.time));

  const change = (id: string, changes: Partial<Visit>, words: string) => {
    setVisits(visits.map((visit) => (visit.id === id ? { ...visit, ...changes } : visit)));
    setNote(words);
  };
  const turn = ({ id, work, isDone }: Visit) =>
    change(id, { isDone: !isDone }, `${work} is ${isDone ? 'not done yet' : 'done'}`);
  const startMove = (id: string) => {
    setMovedId(id);
    setIsMoving(true);
  };
  const move = (time: string) => {
    change(movedId, { time }, `${moved?.work} is now at ${time}`);
    setIsMoving(false);
  };

  return (
    <div className="flex w-full max-w-82 flex-col gap-3">
      <div className="overflow-hidden rounded-[2rem] border bg-background pb-5 shadow-xs/5">
        <div className="flex h-15 items-center justify-between px-5">
          <p className="font-semibold text-lg">Today</p>
          <p className="text-muted-foreground text-sm tabular-nums">
            {open === visits.length ? `${open} visits` : `${open} of ${visits.length} left`}
          </p>
        </div>
        <ul aria-label="Visits today" className="border-b">
          {inOrder.map((visit) => (
            <VisitRow
              key={visit.id}
              onCall={() => setNote(`Calling ${visit.hall}`)}
              onMove={() => startMove(visit.id)}
              onTurn={() => turn(visit)}
              visit={visit}
            />
          ))}
        </ul>
      </div>
      <p aria-live="polite" className="text-center text-muted-foreground text-xs max-sm:min-h-8">
        {note}
      </p>
      <MoveDialog
        isOpen={isMoving}
        onMove={move}
        onOpenChange={setIsMoving}
        taken={visits.map(({ time }) => time)}
        visit={moved}
      />
    </div>
  );
}
