'use client';

import { useState } from 'react';
import { Avatar, AvatarFallback } from '@/registry/default/ui/avatar';
import { Badge } from '@/registry/default/ui/badge';
import { Button } from '@/registry/default/ui/button';
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardPanel,
  CardTitle,
} from '@/registry/default/ui/card';
import { Checkbox } from '@/registry/default/ui/checkbox';
import { Label } from '@/registry/default/ui/label';

const events = [
  { name: 'New disk fitted', person: 'Tim Collins', time: '8:52' },
  { name: 'Ticket taken', person: 'Michael Lever', time: '8:10' },
];

const others = [
  {
    initials: 'ML',
    tone: 'bg-iris-500/12 text-iris-700 dark:bg-iris-400/16 dark:text-iris-300',
  },
  {
    initials: 'TC',
    tone: 'bg-jade-500/12 text-jade-700 dark:bg-jade-400/16 dark:text-jade-300',
  },
  {
    initials: 'AQ',
    tone: 'bg-azure-500/12 text-azure-700 dark:bg-azure-400/16 dark:text-azure-300',
  },
];

const you = {
  initials: 'VB',
  tone: 'bg-cobalt-500/12 text-cobalt-700 dark:bg-cobalt-400/16 dark:text-cobalt-300',
};

const Face = ({ initials, tone }: typeof you) => (
  <Avatar className="[--avatar-size:--spacing(6)]">
    <AvatarFallback className={`text-[.5625rem] ${tone}`}>{initials}</AvatarFallback>
  </Avatar>
);

// The count next to the faces says the same in words.
const Faces = ({ withYou }: { withYou: boolean }) => (
  <div aria-hidden="true" className="flex gap-1 @max-2xs:hidden">
    {others.map((person) => (
      <Face key={person.initials} {...person} />
    ))}
    <span className={withYou ? '' : 'invisible'}>
      <Face {...you} />
    </span>
  </div>
);

const Events = () => (
  <ul className="flex flex-col gap-3 border-y py-4">
    {events.map(({ name, person, time }) => (
      <li className="flex justify-between gap-3" key={name}>
        <div>
          <p className="font-medium text-sm leading-5">{name}</p>
          <p className="text-muted-foreground text-xs leading-4">{person}</p>
        </div>
        <p className="text-muted-foreground text-xs leading-5 tabular-nums">{time}</p>
      </li>
    ))}
  </ul>
);

export function Checkbox16() {
  const [follow, setFollow] = useState(true);
  const [saved, setSaved] = useState(true);
  const isSaved = follow === saved;

  return (
    <Card className="@container w-full max-w-82">
      <CardHeader>
        <CardDescription className="row-start-1">INC-2233</CardDescription>
        <CardTitle>Disk failed in a server</CardTitle>
        <CardAction>
          <Badge variant="info">In work</Badge>
        </CardAction>
        <p className="col-span-full text-muted-foreground text-sm">Rack B2, Hall 1, Dublin</p>
      </CardHeader>
      <CardPanel className="flex flex-col gap-4">
        <Events />
        <div className="flex items-center justify-between gap-3">
          <Label className="items-start gap-2.5 leading-5 sm:leading-5">
            <Checkbox checked={follow} className="mt-0.5" onCheckedChange={setFollow} />
            <span>
              Follow
              <span
                aria-live="polite"
                className="block font-normal text-muted-foreground text-xs leading-4"
              >
                {follow ? `You and ${others.length} more` : `${others.length} people`}
              </span>
            </span>
          </Label>
          <Faces withYou={follow} />
        </div>
      </CardPanel>
      <CardFooter>
        <CardDescription aria-live="polite">{isSaved ? 'Saved' : 'Not saved'}</CardDescription>
        <Button disabled={isSaved} focusableWhenDisabled onClick={() => setSaved(follow)}>
          Save changes
        </Button>
      </CardFooter>
    </Card>
  );
}
