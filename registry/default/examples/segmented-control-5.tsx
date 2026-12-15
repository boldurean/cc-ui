'use client';

import { useState } from 'react';
import { Badge } from '@/registry/default/ui/badge';
import { Card } from '@/registry/default/ui/card';
import { RadioGroupPrimitive, RadioPrimitive } from '@/registry/default/ui/radio-group';
import { SegmentedControl, SegmentedControlItem } from '@/registry/default/ui/segmented-control';

const states = {
  open: {
    name: 'Open',
    count: 12,
    badge: 'secondary',
    orders: [
      { id: 'PO-48207', from: 'Northlink, for Dublin', when: 'Due today' },
      { id: 'PO-48210', from: 'Hartmann, for Cork', when: 'Due tomorrow' },
      { id: 'PO-48213', from: 'Hartmann, for Dublin', when: 'Due Friday' },
    ],
  },
  late: {
    name: 'Late',
    count: 3,
    badge: 'error',
    orders: [
      { id: 'PO-48187', from: 'Hartmann, for Dublin', when: '4 days late' },
      { id: 'PO-48195', from: 'Northlink, for Cork', when: '2 days late' },
      { id: 'PO-48201', from: 'Northlink, for Dublin', when: '1 day late' },
    ],
  },
  done: {
    name: 'Done',
    count: 48,
    badge: 'secondary',
    orders: [
      { id: 'PO-48204', from: 'Northlink, for Cork', when: 'Yesterday' },
      { id: 'PO-48198', from: 'Hartmann, for Dublin', when: '11 December' },
      { id: 'PO-48192', from: 'Hartmann, for Cork', when: '10 December' },
    ],
  },
} as const;

type State = keyof typeof states;

const StateControl = ({ state, onChange }: { state: State; onChange: (state: State) => void }) => (
  <SegmentedControl
    aria-label="Orders"
    className="w-full"
    render={
      <RadioGroupPrimitive onValueChange={(value) => onChange(value as State)} value={state} />
    }
  >
    {Object.entries(states).map(([id, { name, count, badge }]) => (
      <SegmentedControlItem
        className="flex-1 @max-xs:px-1 @max-xs:text-sm"
        key={id}
        render={<RadioPrimitive.Root value={id} />}
      >
        {name}
        <Badge variant={badge}>{count}</Badge>
      </SegmentedControlItem>
    ))}
  </SegmentedControl>
);

export function SegmentedControl5() {
  const [state, setState] = useState<State>('late');
  const { name, count, orders } = states[state];
  const more = count - orders.length;

  return (
    <Card className="@container w-full max-w-82">
      <div className="p-4">
        <StateControl onChange={setState} state={state} />
      </div>
      <ul aria-label={`${name} orders`} className="min-h-54.5 pb-1.5">
        {orders.map(({ id, from, when }) => (
          <li
            className="flex items-center justify-between gap-4 border-t px-5 py-2.5 text-sm"
            key={id}
          >
            <div>
              <p className="font-medium leading-5">{id}</p>
              <p className="text-muted-foreground text-xs leading-4">{from}</p>
            </div>
            <p className="text-end text-muted-foreground">{when}</p>
          </li>
        ))}
        {more > 0 && (
          <li className="border-t px-5 py-2.5 text-muted-foreground text-sm">And {more} more</li>
        )}
      </ul>
    </Card>
  );
}
