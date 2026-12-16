'use client';

import { LockIcon, LockOpenIcon } from 'lucide-react';
import { useId, useState } from 'react';
import { Avatar, AvatarFallback } from '@/registry/default/ui/avatar';
import { Button } from '@/registry/default/ui/button';
import { Field, FieldLabel } from '@/registry/default/ui/field';
import {
  Frame,
  FrameFooter,
  FrameHeader,
  FramePanel,
  FrameTitle,
} from '@/registry/default/ui/frame';
import {
  Popover,
  PopoverClose,
  PopoverDescription,
  PopoverPopup,
  PopoverTitle,
  PopoverTrigger,
} from '@/registry/default/ui/popover';
import { RadioGroupPrimitive, RadioPrimitive } from '@/registry/default/ui/radio-group';
import { SegmentedControl, SegmentedControlItem } from '@/registry/default/ui/segmented-control';
import {
  Select,
  SelectItem,
  SelectPopup,
  SelectTrigger,
  SelectValue,
} from '@/registry/default/ui/select';

const people = {
  anthony: {
    name: 'Anthony Quane',
    initials: 'AQ',
    color: 'bg-azure-500/12 text-azure-700 dark:bg-azure-400/16 dark:text-azure-300',
  },
  anton: {
    name: 'Anton Klymko',
    initials: 'AK',
    color: 'bg-citron-400/12 text-citron-700 dark:bg-citron-300/16 dark:text-citron-300',
  },
  fergal: {
    name: 'Fergal Coffey',
    initials: 'FC',
    color: 'bg-ember-400/12 text-ember-700 dark:bg-ember-300/16 dark:text-ember-300',
  },
  michael: {
    name: 'Michael Lever',
    initials: 'ML',
    color: 'bg-iris-500/12 text-iris-700 dark:bg-iris-400/16 dark:text-iris-300',
  },
  tim: {
    name: 'Tim Collins',
    initials: 'TC',
    color: 'bg-jade-500/12 text-jade-700 dark:bg-jade-400/16 dark:text-jade-300',
  },
} as const;

type PersonId = keyof typeof people;
type Visit = { person: PersonId; minutes: number };
type Side = 'start' | 'end';
type Door = { id: number; hall: string; side: Side; visit: Visit | null };

const personIds = Object.keys(people) as PersonId[];
const lengths = [1, 5, 15];
const racks = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];

const firstDoors: Door[] = [
  { id: 1, hall: 'Hall 1', side: 'start', visit: null },
  { id: 2, hall: 'Hall 1', side: 'end', visit: null },
  { id: 3, hall: 'Hall 2', side: 'end', visit: null },
];

// The clock in this scene stands at 14:20.
const lockTime = (minutes: number) => `14:${20 + minutes}`;

const summaryOf = (doors: Door[]) => {
  const visits = doors.flatMap(({ id, visit }) => (visit === null ? [] : [{ id, ...visit }]));
  const first = visits.toSorted((one, other) => one.minutes - other.minutes).at(0);
  if (first === undefined) return `All ${doors.length} doors are locked`;
  const time = lockTime(first.minutes);
  return visits.length === 1
    ? `Door ${first.id} is open until ${time} for ${people[first.person].name}`
    : `${visits.length} doors are open, door ${first.id} locks first at ${time}`;
};

const PersonName = ({ id }: { id: PersonId }) => (
  <span className="flex items-center gap-2">
    <Avatar aria-hidden="true" className="[--avatar-size:--spacing(5)]">
      <AvatarFallback className={people[id].color}>{people[id].initials}</AvatarFallback>
    </Avatar>
    {people[id].name}
  </span>
);

type DraftProps = { draft: Visit; onDraftChange: (draft: Visit) => void };

const LengthField = ({ draft, onDraftChange }: DraftProps) => {
  const id = useId();

  return (
    <div className="flex flex-col gap-2">
      <p className="font-medium text-base/4.5 sm:text-sm/4" id={id}>
        Open for
      </p>
      <SegmentedControl
        aria-labelledby={id}
        className="w-full"
        render={
          <RadioGroupPrimitive
            onValueChange={(minutes) => onDraftChange({ ...draft, minutes: Number(minutes) })}
            value={draft.minutes}
          />
        }
      >
        {lengths.map((minutes) => (
          <SegmentedControlItem
            className="flex-1"
            key={minutes}
            render={<RadioPrimitive.Root value={minutes} />}
          >
            {minutes} min
          </SegmentedControlItem>
        ))}
      </SegmentedControl>
    </div>
  );
};

const PersonField = ({ draft, onDraftChange }: DraftProps) => (
  <Field>
    <FieldLabel>Who comes in</FieldLabel>
    <Select
      onValueChange={(next) => onDraftChange({ ...draft, person: next ?? draft.person })}
      value={draft.person}
    >
      <SelectTrigger>
        <SelectValue>{(id: PersonId) => <PersonName id={id} />}</SelectValue>
      </SelectTrigger>
      <SelectPopup>
        {personIds.map((id) => (
          <SelectItem key={id} value={id}>
            <PersonName id={id} />
          </SelectItem>
        ))}
      </SelectPopup>
    </Select>
  </Field>
);

type DoorProps = { door: Door; onChange: (visit: Visit | null) => void };

const LockedDoor = ({ door, draft, onDraftChange, onChange }: DoorProps & DraftProps) => (
  <div className="flex flex-col gap-4">
    <div>
      <PopoverTitle className="text-sm leading-5">Open door {door.id}</PopoverTitle>
      <PopoverDescription>{door.hall}</PopoverDescription>
    </div>
    <LengthField draft={draft} onDraftChange={onDraftChange} />
    <PersonField draft={draft} onDraftChange={onDraftChange} />
    <div className="flex flex-col gap-2">
      <PopoverClose onClick={() => onChange(draft)} render={<Button className="w-full" />}>
        Open door
      </PopoverClose>
      <p aria-live="polite" className="text-center text-muted-foreground text-xs tabular-nums">
        Locks again at {lockTime(draft.minutes)}
      </p>
    </div>
  </div>
);

type OpenDoorProps = DoorProps & { visit: Visit };

const OpenDoor = ({ door, visit, onChange }: OpenDoorProps) => (
  <div className="flex flex-col gap-4">
    <div>
      <PopoverTitle className="text-sm leading-5">Door {door.id} is open</PopoverTitle>
      <PopoverDescription>
        For {people[visit.person].name}, until {lockTime(visit.minutes)}
      </PopoverDescription>
    </div>
    <PopoverClose
      onClick={() => onChange(null)}
      render={<Button className="w-full" variant="outline" />}
    >
      Lock now
    </PopoverClose>
  </div>
);

const DoorPopover = ({ door, onChange }: DoorProps) => {
  const { id, visit } = door;
  // Lives outside the popup, so a stray press never resets the choices.
  const [draft, setDraft] = useState<Visit>({ person: 'anton', minutes: 5 });
  const Icon = visit === null ? LockIcon : LockOpenIcon;

  return (
    <Popover>
      <PopoverTrigger
        aria-label={
          visit === null
            ? `Door ${id}, locked`
            : `Door ${id}, open until ${lockTime(visit.minutes)}`
        }
        render={
          <Button
            className={`data-popup-open:border-primary data-popup-open:text-primary ${visit === null ? '' : 'text-success-foreground'}`}
            size="icon-sm"
            variant="outline"
          />
        }
      >
        <Icon aria-hidden="true" className="size-3.5" />
      </PopoverTrigger>
      <PopoverPopup className="w-67">
        {visit === null ? (
          <LockedDoor door={door} draft={draft} onChange={onChange} onDraftChange={setDraft} />
        ) : (
          <OpenDoor door={door} onChange={onChange} visit={visit} />
        )}
      </PopoverPopup>
    </Popover>
  );
};

const RackRow = () => (
  <div aria-hidden="true" className="mx-auto grid w-60 max-w-full grid-cols-8 gap-1">
    {racks.map((rack) => (
      <span className="aspect-11/13 rounded-sm border bg-muted" key={rack} />
    ))}
  </div>
);

const sideLooks = {
  start: { name: 'col-start-1 text-start', button: '-start-3.5' },
  end: { name: 'col-start-3 text-end', button: '-end-3.5' },
} as const;

type HallProps = {
  name: string;
  doors: Door[];
  onChange: (id: number, visit: Visit | null) => void;
};

const Hall = ({ name, doors, onChange }: HallProps) => (
  <div className="relative mx-3.5 flex flex-col gap-3 rounded-sm border-2 border-foreground/16 px-5.5 py-4">
    <RackRow />
    <div className="grid grid-cols-3 text-muted-foreground text-xs leading-4">
      <p className="col-start-2 row-start-1 text-center font-medium text-foreground">{name}</p>
      {doors.map((door) => (
        <p aria-hidden="true" className={`row-start-1 ${sideLooks[door.side].name}`} key={door.id}>
          Door {door.id}
        </p>
      ))}
    </div>
    <RackRow />
    {doors.map((door) => (
      <div
        className={`absolute top-1/2 -translate-y-1/2 ${sideLooks[door.side].button}`}
        key={door.id}
      >
        <DoorPopover door={door} onChange={(visit) => onChange(door.id, visit)} />
      </div>
    ))}
  </div>
);

export function Popover19() {
  const [doors, setDoors] = useState(firstDoors);
  const change = (id: number, visit: Visit | null) =>
    setDoors(doors.map((door) => (door.id === id ? { ...door, visit } : door)));
  const doorsOf = (hall: string) => doors.filter((door) => door.hall === hall);

  return (
    <Frame className="@container w-full max-w-md">
      <FrameHeader className="h-12 flex-row items-center justify-between gap-3 px-4 py-0">
        <FrameTitle>Server rooms, Dublin</FrameTitle>
        <p className="text-muted-foreground text-sm tabular-nums">
          <span className="@max-sm:hidden">Tuesday, </span>14:20
        </p>
      </FrameHeader>
      <FramePanel className="flex flex-col gap-2.5 p-5 @max-xs:px-2">
        <Hall doors={doorsOf('Hall 1')} name="Hall 1" onChange={change} />
        <Hall doors={doorsOf('Hall 2')} name="Hall 2" onChange={change} />
      </FramePanel>
      <FrameFooter className="px-4 py-3">
        <p aria-live="polite" className="text-muted-foreground text-sm @max-sm:min-h-10">
          {summaryOf(doors)}
        </p>
      </FrameFooter>
    </Frame>
  );
}
