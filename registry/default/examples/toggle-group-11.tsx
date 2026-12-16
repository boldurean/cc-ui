'use client';

import { ArrowDownIcon, ArrowUpIcon } from 'lucide-react';
import { useState } from 'react';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';
import { ToggleGroup, ToggleGroupItem } from '@/registry/default/ui/toggle-group';

// In the order they came in.
const parts = [
  { name: 'Power cable set', stock: 40 },
  { name: 'Patch cable, 3 m', stock: 340 },
  { name: 'Rail kit, 2U', stock: 12 },
  { name: 'Fiber cable, 3 m', stock: 96 },
];

type Part = (typeof parts)[number];

const orders = {
  fewest: {
    name: 'Fewest first',
    Icon: ArrowUpIcon,
    compare: (a: Part, b: Part) => a.stock - b.stock,
  },
  most: {
    name: 'Most first',
    Icon: ArrowDownIcon,
    compare: (a: Part, b: Part) => b.stock - a.stock,
  },
};

const unsorted = { name: 'Not sorted', compare: () => 0 };

type Order = keyof typeof orders;

export function ToggleGroup11() {
  const [picked, setPicked] = useState<Order[]>(['fewest']);
  const order = picked.at(0);
  const { name, compare } = order === undefined ? unsorted : orders[order];

  return (
    <Frame className="w-full max-w-82">
      <FrameHeader className="h-12 flex-row items-center gap-2 py-0 ps-4 pe-2">
        <FrameTitle className="flex-1">Stock, Dublin</FrameTitle>
        <p aria-live="polite" className="text-muted-foreground text-sm">
          {name}
        </p>
        <ToggleGroup
          aria-label="Sort by stock"
          // A second press on an arrow gives an empty list, so the rows go back to their first order.
          onValueChange={(next) => setPicked(next as Order[])}
          size="sm"
          value={picked}
        >
          {Object.entries(orders).map(([id, { name: label, Icon }]) => (
            <ToggleGroupItem aria-label={label} key={id} value={id}>
              <Icon aria-hidden="true" />
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
      </FrameHeader>
      <FramePanel className="overflow-hidden p-0">
        <ul>
          {parts.toSorted(compare).map((part) => (
            <li
              className="flex items-center justify-between gap-4 border-t px-4 py-2.5 text-sm first:border-t-0"
              key={part.name}
            >
              {part.name}
              <span className="font-medium tabular-nums">{part.stock}</span>
            </li>
          ))}
        </ul>
      </FramePanel>
    </Frame>
  );
}
