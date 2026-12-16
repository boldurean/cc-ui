'use client';

import { type KeyboardEvent, useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { FramePanel } from '@/registry/default/ui/frame';
import { Kbd } from '@/registry/default/ui/kbd';
import {
  Popover,
  PopoverDescription,
  PopoverPopup,
  PopoverTitle,
  PopoverTrigger,
} from '@/registry/default/ui/popover';

type Place = { letter: string; name: string; note: string };

const stock: Place = { letter: 'S', name: 'Stock', note: '2 low' };

const places: Place[] = [
  { letter: 'T', name: 'Tickets', note: '7 open' },
  { letter: 'O', name: 'Orders', note: '3 on the way' },
  stock,
  { letter: 'R', name: 'Racks', note: 'A1 to D8' },
];

type PlacesProps = { onGo: (place: Place) => void };

const Places = ({ onGo }: PlacesProps) => (
  <>
    <div className="flex h-10 items-center gap-2 px-2">
      <Kbd className="bg-primary text-primary-foreground">G</Kbd>
      <PopoverTitle className="flex-1 text-sm">Go to</PopoverTitle>
      <PopoverDescription className="text-xs">Press one more key</PopoverDescription>
    </div>
    <ul>
      {places.map((place) => (
        <li key={place.letter}>
          <Button
            aria-keyshortcuts={place.letter}
            className="w-full justify-start px-2 font-normal *:data-[slot=button-label]:flex-1"
            onClick={() => onGo(place)}
            variant="ghost"
          >
            <Kbd>{place.letter}</Kbd>
            {place.name}
            <span className="ms-auto text-muted-foreground text-xs">{place.note}</span>
          </Button>
        </li>
      ))}
    </ul>
    <p className="mt-1 flex h-9 items-center gap-2 border-t px-2 text-muted-foreground text-xs">
      <Kbd>Esc</Kbd>
      to stay here
    </p>
  </>
);

export function Kbd7() {
  const [open, setOpen] = useState(false);
  const [here, setHere] = useState(stock);
  const go = (place: Place) => {
    setHere(place);
    setOpen(false);
  };
  // The second key lands here too: events inside the popover reach the panel around its trigger.
  const handleKeyDown = ({ altKey, ctrlKey, key, metaKey }: KeyboardEvent) => {
    if (altKey || ctrlKey || metaKey) return;
    const letter = key.toUpperCase();
    const place = places.find((other) => other.letter === letter);
    if (letter === 'G') setOpen(true);
    if (open && place !== undefined) go(place);
  };

  return (
    <FramePanel
      className="flex w-full max-w-82 items-center justify-between gap-4 p-4 outline-none"
      onKeyDown={handleKeyDown}
      tabIndex={-1}
    >
      <div aria-live="polite" className="min-w-0">
        <p className="truncate font-semibold text-base leading-5">{here.name}</p>
        <p className="truncate text-muted-foreground text-xs leading-4">{here.note}</p>
      </div>
      <Popover onOpenChange={setOpen} open={open}>
        <PopoverTrigger
          aria-keyshortcuts="G"
          render={<Button className="pe-1.5" variant="outline" />}
        >
          Go to
          <Kbd>G</Kbd>
        </PopoverTrigger>
        <PopoverPopup
          align="end"
          className="w-70 *:data-[slot=popover-viewport]:py-1 *:data-[slot=popover-viewport]:[--viewport-inline-padding:--spacing(1)]"
        >
          <Places onGo={go} />
        </PopoverPopup>
      </Popover>
    </FramePanel>
  );
}
