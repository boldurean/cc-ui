'use client';

import { useState } from 'react';
import { Avatar, AvatarFallback } from '@/registry/default/ui/avatar';
import { Button } from '@/registry/default/ui/button';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';
import { RadioGroupPrimitive, RadioPrimitive } from '@/registry/default/ui/radio-group';

// The spot and the way are in pixels of the map, which is 648 wide and 316 high.
const people = {
  tim: {
    name: 'Tim Collins',
    initials: 'TC',
    tone: 'bg-jade-500/12 text-jade-700 dark:bg-jade-400/16 dark:text-jade-300',
    away: '4.2 km away',
    time: '12 min',
    spot: 'top-[130px] left-[457px]',
    way: 'M477 150L470 92L344 112',
  },
  anton: {
    name: 'Anton Klymko',
    initials: 'AK',
    tone: 'bg-citron-400/12 text-citron-700 dark:bg-citron-300/16 dark:text-citron-300',
    away: '6.1 km away',
    time: '19 min',
    spot: 'top-[252px] left-[484px]',
    way: 'M504 272L486 232L384 224L344 112',
  },
};

type Id = keyof typeof people;

const ids: Id[] = ['tim', 'anton'];

const lanes =
  'M322 36L480 12M333 74L474 52M374-4L398 103M424-4L436 97M480 44L580 30M522-4L530 88M398 103L432 228M357 148L474 132M530 88L538 228M474 132L580 122M432 228L456 320M398 270L496 262M538 228L552 320M496 262L580 256M300 122L336 320M276 284L402 274';
const roads =
  'M312-4L344 112L384 224L410 320M0 150L270 128L344 112L470 92L590 82M484-4L470 92L486 232L520 320M0 262L270 240L384 224L486 232L600 224';

const Streets = ({ picked }: { picked: Id }) => (
  <svg
    aria-label={`Map with the way from ${people[picked].name} to Dublin, Hall 1`}
    className="size-full overflow-visible fill-none [--water:color-mix(in_srgb,var(--color-azure-500)_16%,var(--background))]"
    role="img"
    strokeLinecap="round"
    strokeLinejoin="round"
    viewBox="0 0 648 316"
  >
    <path
      className="stroke-(--water)"
      d="M0 196C120 178 250 214 350 180S500 196 600 178"
      strokeWidth="14"
    />
    <path
      className="fill-jade-500/16"
      d="M484 48L526 42L530 82L478 87ZM394 232L430 234L438 264L404 266Z"
    />
    <path className="stroke-background" d={lanes} strokeWidth="4" />
    <path className="stroke-background" d={roads} strokeWidth="9" />
    <path
      className="fill-(--water)"
      d="M588 0C568 54 604 104 578 158C556 206 606 248 584 316H900V0Z"
    />
    <path className="stroke-primary" d={people[picked].way} strokeWidth="4" />
    <circle className="fill-primary stroke-background" cx="344" cy="112" r="8" strokeWidth="4" />
  </svg>
);

const CityMap = ({ picked }: { picked: Id }) => (
  <div className="relative h-79 overflow-hidden bg-foreground/8 @max-xl:h-62">
    {/* On a narrow screen the map slides, so the people and the hall stay in view. */}
    <div className="absolute top-0 left-0 h-79 w-162 @max-xl:-top-13.5 @max-xl:left-[calc(50%-411px)]">
      <Streets picked={picked} />
      <span
        aria-hidden="true"
        className="absolute top-[68px] left-[344px] -translate-x-1/2 whitespace-nowrap rounded-md border bg-popover px-2 py-1 text-xs leading-4 shadow-xs/5"
      >
        Dublin, Hall 1
      </span>
      {ids.map((id) => (
        <Avatar
          aria-hidden="true"
          className={`absolute bg-background font-semibold shadow-lg/10 outline-2 outline-offset-2 ring-2 ring-background [--avatar-size:--spacing(10)] ${people[id].spot} ${id === picked ? 'outline-primary' : 'outline-transparent'}`}
          key={id}
        >
          <AvatarFallback className={people[id].tone}>{people[id].initials}</AvatarFallback>
        </Avatar>
      ))}
    </div>
  </div>
);

const PersonRow = ({ id, sent }: { id: Id; sent: boolean }) => {
  const { away, initials, name, time, tone } = people[id];

  return (
    <RadioPrimitive.Root
      className="group/person flex h-15 cursor-pointer items-center gap-3 border-t px-4 outline-none transition-opacity focus-visible:inset-ring-2 focus-visible:inset-ring-ring data-checked:bg-muted data-disabled:cursor-default data-disabled:not-data-checked:opacity-64"
      value={id}
    >
      <Avatar aria-hidden="true">
        <AvatarFallback className={tone}>{initials}</AvatarFallback>
      </Avatar>
      <span className="min-w-0 flex-1">
        <span className="block font-medium text-sm leading-5">{name}</span>
        <span className="block text-muted-foreground text-xs leading-4">
          {sent ? 'Sent to Hall 1' : away}
        </span>
      </span>
      <span className="text-sm tabular-nums group-data-checked/person:font-semibold">{time}</span>
    </RadioPrimitive.Root>
  );
};

type PickerProps = {
  picked: Id;
  sent: boolean;
  onPick: (id: Id) => void;
  onSend: () => void;
};

const Picker = ({ onPick, onSend, picked, sent }: PickerProps) => (
  <div className="absolute top-3 left-3 w-64 rounded-xl border bg-popover shadow-lg/5 @max-xl:static @max-xl:w-full @max-xl:rounded-none @max-xl:border-0 @max-xl:border-t @max-xl:shadow-none">
    <div className="px-4 py-3.5">
      <p className="font-semibold text-sm leading-5">The switch does not boot</p>
      <p className="text-muted-foreground text-xs leading-4">SW-480, rack C2</p>
    </div>
    <RadioGroupPrimitive
      aria-label="Who goes"
      className="flex flex-col"
      disabled={sent}
      onValueChange={(value) => onPick(value as Id)}
      value={picked}
    >
      {ids.map((id) => (
        <PersonRow id={id} key={id} sent={sent && id === picked} />
      ))}
    </RadioGroupPrimitive>
    <div className="border-t px-4 pt-3 pb-4">
      <Button className="w-full" onClick={onSend} variant={sent ? 'outline' : 'default'}>
        {sent ? 'Undo' : `Send ${people[picked].name}`}
      </Button>
    </div>
  </div>
);

export function Avatar30() {
  const [picked, setPicked] = useState<Id>('tim');
  const [sent, setSent] = useState(false);

  return (
    <Frame className="@container w-full max-w-2xl">
      <FrameHeader className="h-12 flex-row items-center gap-2 px-4 py-0 text-muted-foreground text-sm">
        <FrameTitle className="text-foreground">Who is nearest</FrameTitle>
        <p className="flex-1 @max-2xs:hidden">Ticket 5127</p>
        <p aria-live="polite" className="@max-2xs:ms-auto">
          {sent ? '1 person free' : '2 people free'}
        </p>
      </FrameHeader>
      <FramePanel className="overflow-hidden p-0">
        <CityMap picked={picked} />
        <Picker onPick={setPicked} onSend={() => setSent(!sent)} picked={picked} sent={sent} />
      </FramePanel>
    </Frame>
  );
}
