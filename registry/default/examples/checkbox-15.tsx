'use client';

import { MapPinIcon, TruckIcon } from 'lucide-react';
import { useRef, useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Checkbox } from '@/registry/default/ui/checkbox';
import { Label } from '@/registry/default/ui/label';

const stops = {
  from: { name: 'Northlink', Icon: TruckIcon },
  to: { name: 'Bristol', Icon: MapPinIcon },
};

const Stop = ({ name, Icon }: (typeof stops)['from']) => (
  <span className="flex w-16 flex-col items-center gap-2 text-muted-foreground text-xs leading-4">
    <span className="flex size-8 items-center justify-center rounded-lg border bg-background text-foreground">
      <Icon className="size-4 opacity-80" />
    </span>
    {name}
  </span>
);

// The words above say the same, so the drawing is only for the eye.
const Route = () => (
  <div
    aria-hidden="true"
    className="flex items-start justify-between gap-2 rounded-lg bg-muted px-2 py-3"
  >
    <Stop {...stops.from} />
    <span className="mt-4 flex-1 border-input border-t border-dashed" />
    <Stop {...stops.to} />
  </div>
);

const Gone = ({ forGood, onShow }: { forGood: boolean; onShow: () => void }) => (
  <div className="flex flex-col items-center justify-center gap-3 rounded-xl border border-dashed p-4 text-center text-sm">
    <p aria-live="polite" className="text-muted-foreground">
      {forGood ? 'Hidden from now on' : 'Closed, and back tomorrow'}
    </p>
    <Button onClick={onShow} size="sm" variant="outline">
      Show it again
    </Button>
  </div>
);

export function Checkbox15() {
  const place = useRef<HTMLDivElement>(null);
  const [forGood, setForGood] = useState(true);
  const [closed, setClosed] = useState(false);

  // The pressed button goes away, so the focus stays in this place.
  const close = (isClosed: boolean) => {
    setClosed(isClosed);
    place.current?.focus();
  };

  // Both states lie in one cell of the grid, so the place keeps its height.
  return (
    <div
      className="grid w-full max-w-72 outline-none *:col-start-1 *:row-start-1"
      ref={place}
      tabIndex={-1}
    >
      <section
        aria-label="News"
        className={`flex flex-col gap-3 rounded-xl border bg-popover p-4 text-popover-foreground shadow-lg/5 ${closed ? 'invisible' : ''}`}
      >
        <div className="flex flex-col gap-0.5">
          <p className="font-semibold text-sm leading-5">Parcels now go to Bristol</p>
          <p className="text-muted-foreground text-sm leading-4.5">
            Northlink sends all of them there from today, and no longer to Leeds.
          </p>
        </div>
        <Route />
        <div className="flex items-center justify-between gap-3">
          <Label className="font-normal leading-5 sm:leading-5">
            <Checkbox checked={forGood} onCheckedChange={setForGood} />
            Hide this from now on
          </Label>
          <Button onClick={() => close(true)} size="sm">
            Close
          </Button>
        </div>
      </section>
      {closed && <Gone forGood={forGood} onShow={() => close(false)} />}
    </div>
  );
}
