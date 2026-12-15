'use client';

import { CalendarClockIcon, CheckIcon, ChevronDownIcon, FilePenIcon } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardPanel,
  CardTitle,
} from '@/registry/default/ui/card';
import { Group, GroupSeparator } from '@/registry/default/ui/group';
import { Menu, MenuItem, MenuPopup, MenuTrigger } from '@/registry/default/ui/menu';

const lines = [
  { name: 'Rail kit, 1U', pieces: 80, price: 12.5 },
  { name: 'Rail kit, 2U', pieces: 48, price: 5 },
];

const states = {
  open: 'Not sent yet',
  draft: 'Saved as a draft',
  monday: 'Goes out Monday 21 December',
  placed: 'Placed, arrives on Friday',
};

type State = keyof typeof states;
type ActionsProps = { placed: boolean; onMove: (state: State) => void };

const total = lines.reduce((sum, { pieces, price }) => sum + pieces * price, 0);
const euros = (amount: number) => `€${amount.toLocaleString('en')}`;

const OrderActions = ({ placed, onMove }: ActionsProps) => (
  <Group aria-label="Order actions">
    <Button className="min-w-25" disabled={placed} onClick={() => onMove('placed')}>
      {placed && <CheckIcon aria-hidden="true" />}
      {placed ? 'Placed' : 'Place order'}
    </Button>
    <GroupSeparator className="bg-primary/72" />
    <Menu>
      <MenuTrigger
        disabled={placed}
        render={<Button aria-label="More ways to order" size="icon" />}
      >
        <ChevronDownIcon aria-hidden="true" />
      </MenuTrigger>
      <MenuPopup align="end">
        <MenuItem onClick={() => onMove('draft')}>
          <FilePenIcon aria-hidden="true" />
          Save as draft
        </MenuItem>
        <MenuItem onClick={() => onMove('monday')}>
          <CalendarClockIcon aria-hidden="true" />
          Order next Monday
        </MenuItem>
      </MenuPopup>
    </Menu>
  </Group>
);

export function Group15() {
  const [state, setState] = useState<State>('open');

  return (
    <Card className="w-full max-w-82">
      <CardHeader>
        <CardTitle>Rails for rack B4</CardTitle>
        <CardDescription aria-live="polite">{states[state]}</CardDescription>
      </CardHeader>
      <CardPanel>
        <dl className="flex flex-col gap-2 text-sm">
          {lines.map(({ name, pieces, price }) => (
            <div className="flex justify-between gap-4" key={name}>
              <dt>
                {name} <span className="text-muted-foreground">× {pieces}</span>
              </dt>
              <dd className="tabular-nums">{euros(pieces * price)}</dd>
            </div>
          ))}
        </dl>
      </CardPanel>
      <CardFooter>
        <p className="min-w-0 flex-1 ps-3 text-muted-foreground text-sm">
          Total <span className="font-semibold text-foreground tabular-nums">{euros(total)}</span>
        </p>
        <OrderActions onMove={setState} placed={state === 'placed'} />
      </CardFooter>
    </Card>
  );
}
