'use client';

import { useRef } from 'react';
import { Button } from '@/registry/default/ui/button';
import { ScrollArea } from '@/registry/default/ui/scroll-area';

const steps = [
  'Order sent',
  'Order confirmed',
  'Servers packed',
  'Left the warehouse',
  'Arrived in Dublin',
  'Signed for at Hall 1',
  'Racked in B4',
  'Cabled',
  'Tested',
  'Handed over',
];

export function ScrollArea20() {
  const viewport = useRef<HTMLDivElement>(null);

  const showLast = () => viewport.current?.scrollTo({ top: viewport.current.scrollHeight });

  return (
    <div className="flex w-full max-w-64 flex-col items-start gap-3">
      <ScrollArea
        className="h-40 rounded-lg border"
        scrollFade
        viewportProps={{
          'aria-label': 'Steps of the delivery',
          className: 'motion-safe:scroll-smooth',
          ref: viewport,
          role: 'region',
        }}
      >
        <ol className="px-4 py-2 text-sm">
          {steps.map((step) => (
            <li className="py-1.5" key={step}>
              {step}
            </li>
          ))}
        </ol>
      </ScrollArea>
      <Button onClick={showLast} variant="outline">
        Show the last step
      </Button>
    </div>
  );
}
