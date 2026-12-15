'use client';

import { ArrowDownIcon, ArrowUpIcon } from 'lucide-react';
import { useState } from 'react';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';
import { ToggleGroup, ToggleGroupItem } from '@/registry/default/ui/toggle-group';

const parts = [
  { name: 'Rail kit, 2U', stock: 12 },
  { name: 'Power cable set', stock: 40 },
  { name: 'Fiber cable, 3 m', stock: 96 },
  { name: 'Patch cable, 3 m', stock: 340 },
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

type Order = keyof typeof orders;

export function ToggleGroup11() {
  const [order, setOrder] = useState<Order>('fewest');
  const { name, compare } = orders[order];

  return (
    <Frame className="w-full max-w-82">
      <FrameHeader className="h-12 flex-row items-center gap-2 py-0 ps-4 pe-2">
        <FrameTitle className="flex-1">Stock, Dublin</FrameTitle>
        <p aria-live="polite" className="text-muted-foreground text-sm">
          {name}
        </p>
        <ToggleGroup
          aria-label="Sort by stock"
          // Pressing the chosen arrow again gives an empty list. One order always stays.
          onValueChange={(next) => setOrder((next.at(0) ?? order) as Order)}
          size="sm"
          value={[order]}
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
