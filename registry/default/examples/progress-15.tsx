'use client';

import { CheckIcon, PrinterIcon } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import {
  Frame,
  FrameFooter,
  FrameHeader,
  FramePanel,
  FrameTitle,
} from '@/registry/default/ui/frame';
import {
  Progress,
  ProgressIndicator,
  ProgressLabel,
  ProgressTrack,
} from '@/registry/default/ui/progress';

const printers = [
  { name: 'Label printer', place: 'By the gate' },
  { name: 'Office printer', place: 'Ground floor' },
];

// A strip of light twice as wide as the bar slides through it. It stands still for people who ask
// for less motion.
const searchLight =
  'h-full bg-[linear-gradient(90deg,transparent_18%,var(--primary)_31%,var(--primary)_35%,transparent_35.5%)] bg-size-[200%_100%] bg-transparent animate-[skeleton_2.4s_linear_infinite] motion-reduce:animate-none';

const Search = ({ searching }: { searching: boolean }) => (
  <div className="p-4">
    <Progress
      className="gap-2.5"
      getAriaValueText={() => (searching ? 'Still looking' : 'Stopped')}
      value={searching ? null : 100}
    >
      <ProgressLabel>
        {searching ? 'Looking for printers near you' : 'The search has stopped'}
      </ProgressLabel>
      <ProgressTrack className="h-2">
        <ProgressIndicator
          className={searching ? searchLight : 'bg-muted-foreground/64 transition-none'}
        />
      </ProgressTrack>
      <p className="text-muted-foreground text-xs leading-4">
        {searching ? '18 seconds so far' : 'It took 18 seconds'}
      </p>
    </Progress>
  </div>
);

type PrinterRowProps = { printer: (typeof printers)[number]; picked: boolean; onPick: () => void };

const PrinterRow = ({ printer, picked, onPick }: PrinterRowProps) => (
  <li className="flex items-center gap-3 border-t px-4 py-3">
    <div className="flex size-9 shrink-0 items-center justify-center rounded-md bg-muted text-muted-foreground @max-sm:hidden">
      <PrinterIcon aria-hidden="true" className="size-4" />
    </div>
    <div className="min-w-0 flex-1">
      <p className="font-medium text-sm leading-5">{printer.name}</p>
      <p className="text-muted-foreground text-xs leading-4">{printer.place}</p>
    </div>
    <Button
      aria-label={picked ? `${printer.name} is in use` : `Use this one, ${printer.name}`}
      onClick={onPick}
      size="sm"
      variant={picked ? 'secondary' : 'outline'}
    >
      {picked ? <CheckIcon aria-hidden="true" /> : null}
      {picked ? 'In use' : 'Use this one'}
    </Button>
  </li>
);

const noteFor = (searching: boolean, picked: string) => {
  if (searching) return 'Pick one and the search stops';
  return picked === '' ? 'Pick one or search again' : `${picked} is ready`;
};

export function Progress15() {
  const [searching, setSearching] = useState(true);
  const [picked, setPicked] = useState('');

  const pick = (name: string) => {
    setPicked(name);
    setSearching(false);
  };

  const toggleSearch = () => {
    setPicked('');
    setSearching(!searching);
  };

  return (
    <Frame className="@container w-full max-w-md">
      <FrameHeader className="h-12 flex-row items-center justify-between px-4 py-0">
        <FrameTitle>Printers in Dublin</FrameTitle>
        <p className="text-muted-foreground text-sm">2 found{searching ? ' so far' : ''}</p>
      </FrameHeader>
      <FramePanel className="overflow-hidden p-0">
        <Search searching={searching} />
        <ul>
          {printers.map((printer) => (
            <PrinterRow
              key={printer.name}
              onPick={() => pick(printer.name)}
              picked={picked === printer.name}
              printer={printer}
            />
          ))}
        </ul>
      </FramePanel>
      <FrameFooter className="flex items-center justify-between gap-4 ps-4 pe-1 pt-2 pb-1">
        <p aria-live="polite" className="text-muted-foreground text-sm">
          {noteFor(searching, picked)}
        </p>
        <Button onClick={toggleSearch} variant="outline">
          {searching ? 'Stop' : 'Search again'}
        </Button>
      </FrameFooter>
    </Frame>
  );
}
