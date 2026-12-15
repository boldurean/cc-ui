'use client';

import { Undo2Icon, XIcon } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';
import { toastManager } from '@/registry/default/ui/toast';

const parts = [
  { id: 'PC-204', name: 'Patch cable, 3 m', pieces: 240, cost: 960 },
  { id: 'RK-300', name: 'Rail kit, 1U', pieces: 8, cost: 100 },
  { id: 'DS-110', name: 'Docking station', pieces: 2, cost: 190 },
  { id: 'PS-012', name: 'Power cable set', pieces: 12, cost: 150 },
];

type Part = (typeof parts)[number];

const euros = (amount: number) => `€${amount.toLocaleString('en')}`;

// No timeout: people need time to reach Undo with the keyboard.
const showUndo = ({ id, name, pieces, cost }: Part, onUndo: () => void) => {
  const toastId = `off-the-list-${id}`;

  toastManager.add({
    id: toastId,
    title: `${name} is off the list`,
    description: `${pieces} pieces, ${euros(cost)} less`,
    timeout: 0,
    actionProps: {
      children: (
        <>
          <Undo2Icon aria-hidden="true" />
          Undo
        </>
      ),
      onClick: () => {
        toastManager.close(toastId);
        onUndo();
      },
    },
  });
};

const PartRow = ({ part, onRemove }: { part: Part; onRemove: () => void }) => (
  <li className="flex items-center gap-3 border-t py-2 ps-4 pe-2 text-sm first:border-t-0">
    <span className="min-w-0 flex-1 font-medium">{part.name}</span>
    <span className="text-muted-foreground tabular-nums">
      {part.pieces}
      <span className="sr-only"> pieces</span>
    </span>
    <span className="w-12 text-right tabular-nums">{euros(part.cost)}</span>
    <Button
      aria-label={`Take ${part.name} off the list`}
      onClick={onRemove}
      size="icon-sm"
      variant="ghost"
    >
      <XIcon aria-hidden="true" />
    </Button>
  </li>
);

export function Toast14() {
  const [removed, setRemoved] = useState<string[]>([]);
  const order = parts.filter(({ id }) => !removed.includes(id));
  const total = order.reduce((sum, { cost }) => sum + cost, 0);

  const takeOff = (part: Part) => {
    setRemoved((ids) => [...ids, part.id]);
    showUndo(part, () => setRemoved((ids) => ids.filter((id) => id !== part.id)));
  };

  return (
    <Frame className="w-full max-w-md">
      <FrameHeader className="h-12 flex-row items-center justify-between px-4 py-0">
        <FrameTitle>New order, Dublin</FrameTitle>
        <p aria-live="polite" className="font-semibold text-sm tabular-nums">
          {euros(total)}
        </p>
      </FrameHeader>
      <FramePanel className="overflow-hidden p-0">
        {order.length === 0 ? (
          <p className="px-4 py-3 text-muted-foreground text-sm">Nothing on the list</p>
        ) : (
          <ul>
            {order.map((part) => (
              <PartRow key={part.id} onRemove={() => takeOff(part)} part={part} />
            ))}
          </ul>
        )}
      </FramePanel>
    </Frame>
  );
}
