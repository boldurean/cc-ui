'use client';

import { UsersRoundIcon } from 'lucide-react';
import { useState } from 'react';
import { Avatar, AvatarFallback } from '@/registry/default/ui/avatar';
import { Button } from '@/registry/default/ui/button';
import { Card, CardDescription, CardFooter, CardPanel } from '@/registry/default/ui/card';
import { Tree, TreeItem } from '@/registry/default/ui/tree';

const teams = [
  {
    name: 'Service desk',
    people: [
      { name: 'Anton Klymko', initials: 'AK', tickets: 7 },
      { name: 'Michael Lever', initials: 'ML', tickets: 3 },
    ],
  },
  {
    name: 'Server team',
    people: [
      { name: 'Tim Collins', initials: 'TC', tickets: 5 },
      { name: 'Fergal Coffey', initials: 'FC', tickets: 4 },
    ],
  },
  {
    name: 'Network team',
    people: [
      { name: 'Anthony Quane', initials: 'AQ', tickets: 2 },
      { name: 'Vasilii Boldurean', initials: 'VB', tickets: 6 },
    ],
  },
];

const sum = (numbers: number[]) => numbers.reduce((total, one) => total + one, 0);

export function Tree19() {
  const [value, setValue] = useState('Michael Lever');
  const [owner, setOwner] = useState('');

  return (
    <Card className="w-full max-w-sm">
      <CardPanel className="min-h-80 p-2">
        <Tree
          aria-label="Teams"
          defaultOpen={['Service desk', 'Server team']}
          onValueChange={setValue}
          value={value}
        >
          {teams.map(({ name, people }) => (
            <TreeItem
              end={`${sum(people.map(({ tickets }) => tickets))} tickets`}
              icon={<UsersRoundIcon />}
              key={name}
              label={name}
              value={name}
            >
              {people.map((person) => (
                <TreeItem
                  end={person.tickets}
                  icon={
                    <Avatar className="text-foreground [--avatar-size:--spacing(5)]">
                      <AvatarFallback>{person.initials}</AvatarFallback>
                    </Avatar>
                  }
                  key={person.name}
                  label={person.name}
                  value={person.name}
                />
              ))}
            </TreeItem>
          ))}
        </Tree>
      </CardPanel>
      <CardFooter>
        <CardDescription aria-live="polite" className="min-w-0 flex-1 truncate ps-3">
          {owner === '' ? 'Ticket T-4821' : `${owner} has it`}
        </CardDescription>
        <Button disabled={owner === value} onClick={() => setOwner(value)}>
          Give the ticket
        </Button>
      </CardFooter>
    </Card>
  );
}
