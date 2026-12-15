'use client';

import { ChevronDownIcon } from 'lucide-react';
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
import { Group, GroupSeparator } from '@/registry/default/ui/group';
import {
  Menu,
  MenuPopup,
  MenuRadioGroup,
  MenuRadioItem,
  MenuTrigger,
} from '@/registry/default/ui/menu';

const people = {
  VB: {
    name: 'Vasilii Boldurean',
    role: 'Site lead',
    color: 'bg-cobalt-500/12 text-cobalt-700 dark:bg-cobalt-400/16 dark:text-cobalt-300',
  },
  TC: {
    name: 'Tim Collins',
    role: 'Field engineer',
    color: 'bg-jade-500/12 text-jade-700 dark:bg-jade-400/16 dark:text-jade-300',
  },
  ML: {
    name: 'Michael Lever',
    role: 'Service desk',
    color: 'bg-iris-500/12 text-iris-700 dark:bg-iris-400/16 dark:text-iris-300',
  },
  FC: {
    name: 'Fergal Coffey',
    role: 'Purchasing',
    color: 'bg-ember-400/12 text-ember-700 dark:bg-ember-300/16 dark:text-ember-300',
  },
};

type Person = keyof typeof people;

const onDuty: Person = 'TC';

const PersonRow = ({ label, person }: { label: string; person: Person }) => (
  <div className="flex items-center justify-between gap-4">
    <dt className="text-muted-foreground">{label}</dt>
    <dd className="flex items-center gap-2">
      <Avatar aria-hidden="true" className="text-[.625rem] [--avatar-size:--spacing(6)]">
        <AvatarFallback className={people[person].color}>{person}</AvatarFallback>
      </Avatar>
      {people[person].name}
    </dd>
  </div>
);

type PeopleMenuProps = { owner: Person; disabled: boolean; onPick: (person: Person) => void };

const PeopleMenu = ({ owner, disabled, onPick }: PeopleMenuProps) => (
  <Menu>
    <MenuTrigger
      disabled={disabled}
      render={<Button aria-label="Pick who takes it" size="icon" variant="outline" />}
    >
      <ChevronDownIcon aria-hidden="true" />
    </MenuTrigger>
    <MenuPopup align="end" className="min-w-64">
      <MenuRadioGroup onValueChange={(person) => onPick(person as Person)} value={owner}>
        {Object.entries(people).map(([id, { name, role }]) => (
          <MenuRadioItem closeOnClick key={id} value={id}>
            <span className="flex justify-between gap-4">
              {name} <span className="text-muted-foreground">{role}</span>
            </span>
          </MenuRadioItem>
        ))}
      </MenuRadioGroup>
    </MenuPopup>
  </Menu>
);

export function Group22() {
  const [owner, setOwner] = useState<Person>('VB');
  const [solved, setSolved] = useState(false);

  return (
    <Card className="w-full max-w-82">
      <CardHeader>
        <CardTitle>No network in hall 2</CardTitle>
        <CardDescription>TK-2041, opened at 09:12</CardDescription>
        <CardAction aria-live="polite">
          <Badge variant={solved ? 'success' : 'warning'}>{solved ? 'Solved' : 'Open'}</Badge>
        </CardAction>
      </CardHeader>
      <CardPanel>
        <dl aria-live="polite" className="flex flex-col gap-2 text-sm">
          <PersonRow label="Works on it" person={owner} />
          <PersonRow label="On duty" person={onDuty} />
        </dl>
      </CardPanel>
      <CardFooter>
        <Group aria-label="Answer the ticket" className="w-full">
          <Button className="flex-1" onClick={() => setSolved(!solved)} variant="outline">
            {solved ? 'Open again' : 'Solve'}
          </Button>
          <GroupSeparator />
          <Button
            className="flex-1"
            disabled={solved || owner === onDuty}
            onClick={() => setOwner(onDuty)}
            variant="outline"
          >
            Hand over
          </Button>
          <GroupSeparator />
          <PeopleMenu disabled={solved} onPick={setOwner} owner={owner} />
        </Group>
      </CardFooter>
    </Card>
  );
}
