'use client';

import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import {
  Frame,
  FrameFooter,
  FrameHeader,
  FramePanel,
  FrameTitle,
} from '@/registry/default/ui/frame';

const deliveries = [
  { supplier: 'Hartmann', day: '14 December', boxes: 12 },
  { supplier: 'Northlink', day: '11 December', boxes: 4 },
  { supplier: 'Hartmann', day: '10 December', boxes: 3 },
  { supplier: 'Hartmann', day: '4 December', boxes: 20 },
  { supplier: 'Northlink', day: '2 December', boxes: 6 },
  { supplier: 'Hartmann', day: '30 November', boxes: 8 },
  { supplier: 'Hartmann', day: '26 November', boxes: 2 },
  { supplier: 'Northlink', day: '24 November', boxes: 15 },
  { supplier: 'Hartmann', day: '19 November', boxes: 5 },
  { supplier: 'Northlink', day: '17 November', boxes: 9 },
  { supplier: 'Hartmann', day: '12 November', boxes: 11 },
  { supplier: 'Hartmann', day: '9 November', boxes: 4 },
  { supplier: 'Northlink', day: '5 November', boxes: 7 },
  { supplier: 'Hartmann', day: '3 November', boxes: 18 },
  { supplier: 'Northlink', day: '29 October', boxes: 3 },
  { supplier: 'Hartmann', day: '27 October', boxes: 6 },
  { supplier: 'Hartmann', day: '22 October', boxes: 10 },
  { supplier: 'Northlink', day: '20 October', boxes: 2 },
  { supplier: 'Hartmann', day: '15 October', boxes: 14 },
  { supplier: 'Hartmann', day: '13 October', boxes: 5 },
  { supplier: 'Northlink', day: '8 October', boxes: 8 },
  { supplier: 'Hartmann', day: '6 October', boxes: 16 },
  { supplier: 'Northlink', day: '1 October', boxes: 4 },
];

const step = 5;

export function Pagination4() {
  const [shown, setShown] = useState(step);
  const left = deliveries.length - shown;

  return (
    <Frame className="w-full max-w-82">
      <FrameHeader className="h-12 flex-row items-center justify-between px-4 py-0">
        <FrameTitle>Past deliveries</FrameTitle>
        <p className="text-muted-foreground text-sm tabular-nums">
          {shown} of {deliveries.length}
        </p>
      </FrameHeader>
      <FramePanel className="overflow-hidden p-0">
        <ul>
          {deliveries.slice(0, shown).map(({ supplier, day, boxes }) => (
            <li
              className="flex items-center justify-between gap-3 border-t px-4 py-2 first:border-t-0"
              key={day}
            >
              <div>
                <p className="font-medium text-sm leading-5">{supplier}</p>
                <p className="text-muted-foreground text-xs leading-4">{day}</p>
              </div>
              <p className="text-muted-foreground text-sm tabular-nums">{boxes} boxes</p>
            </li>
          ))}
        </ul>
      </FramePanel>
      <FrameFooter className="flex items-center justify-between gap-4 ps-4 pe-1 pt-2 pb-1">
        <p aria-live="polite" className="text-muted-foreground text-sm tabular-nums">
          {left === 0 ? 'That is all' : `${left} left`}
        </p>
        <Button
          onClick={() => setShown(left === 0 ? step : shown + Math.min(step, left))}
          variant="outline"
        >
          {left === 0 ? 'Show fewer' : `Show ${Math.min(step, left)} more`}
        </Button>
      </FrameFooter>
    </Frame>
  );
}
