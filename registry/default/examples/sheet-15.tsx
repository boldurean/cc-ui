'use client';

import { CheckIcon, ClipboardListIcon } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import {
  NumberField,
  NumberFieldDecrement,
  NumberFieldIncrement,
  NumberFieldInput,
} from '@/registry/default/ui/number-field';
import {
  Sheet,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetPanel,
  SheetPopup,
  SheetTitle,
  SheetTrigger,
} from '@/registry/default/ui/sheet';

// Two parts are counted already, and one SSD is not where it should be.
const shelf = [
  { id: 'patch', name: 'Patch cable, 3 m', listed: 340, counted: 340 },
  { id: 'fiber', name: 'Fiber cable, 3 m', listed: 96, counted: 96 },
  { id: 'ssd', name: 'SSD, 960 GB', listed: 18, counted: 17 },
  { id: 'power', name: 'Power cable set', listed: 40, counted: 40 },
  { id: 'rail', name: 'Rail kit, 2U', listed: 12, counted: 12 },
];

type Part = (typeof shelf)[number];

const differenceText = ({ listed, counted }: Part) => {
  const missing = listed - counted;
  if (missing === 0) return 'All there';
  return missing > 0
    ? `${missing} ${missing === 1 ? 'is' : 'are'} missing`
    : `${-missing} too many`;
};

const PartName = ({ name, listed }: Part) => (
  <div className="min-w-0 flex-1">
    <p className="font-medium text-sm leading-5">{name}</p>
    <p className="text-muted-foreground text-xs leading-4">Listed {listed}</p>
  </div>
);

const CountedPart = ({ part }: { part: Part }) => (
  <li className="flex items-center gap-3 border-b py-3 last:border-b-0">
    <PartName {...part} />
    <p className="text-end">
      <span className="font-medium text-sm leading-5 tabular-nums">{part.counted}</span>
      {part.counted === part.listed ? null : (
        <span className="block text-muted-foreground text-xs leading-4">
          {differenceText(part)}
        </span>
      )}
    </p>
    <CheckIcon aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />
    <span className="sr-only">Counted</span>
  </li>
);

const WaitingPart = ({ part }: { part: Part }) => (
  <li className="flex border-b py-3 last:border-b-0">
    <PartName {...part} />
  </li>
);

const stepButtonClassName =
  'h-11 w-14 rounded-lg border border-input bg-background shadow-xs/5 dark:bg-input/32';

type CurrentPartProps = { part: Part; onCount: (counted: number) => void };

const CurrentPart = ({ part, onCount }: CurrentPartProps) => (
  <li aria-current="step" className="-mx-2 flex flex-col gap-3 rounded-xl bg-muted p-2">
    <div className="flex items-start gap-3">
      <PartName {...part} />
      <p aria-live="polite" className="font-medium text-xs leading-5">
        {differenceText(part)}
      </p>
    </div>
    <NumberField
      className="flex-row items-center justify-between"
      min={0}
      onValueChange={(counted) => onCount(counted ?? part.counted)}
      value={part.counted}
    >
      <NumberFieldDecrement className={stepButtonClassName} />
      <NumberFieldInput
        aria-label={`${part.name}, counted`}
        className="h-11 rounded-lg font-bold text-2xl focus-visible:ring-2 focus-visible:ring-ring sm:h-11"
      />
      <NumberFieldIncrement className={stepButtonClassName} />
    </NumberField>
  </li>
);

const DoneBar = ({ done }: { done: number }) => (
  <div aria-hidden="true" className="flex gap-1">
    {shelf.map(({ id }, place) => (
      <span
        className={`h-1 flex-1 rounded-full transition-colors ${place < done ? 'bg-primary' : 'bg-foreground/10'}`}
        key={id}
      />
    ))}
  </div>
);

type Count = { parts: Part[]; done: number };
type ShelfCountProps = { count: Count; onChange: (count: Count) => void; onFinish: () => void };

const firstCount: Count = { parts: shelf, done: 2 };
const isFinished = ({ parts, done }: Count) => done === parts.length;

const ShelfCount = ({ count, onChange, onFinish }: ShelfCountProps) => {
  const { parts, done } = count;
  const finished = isFinished(count);
  const countPart = (id: string, counted: number) =>
    onChange({
      ...count,
      parts: parts.map((part) => (part.id === id ? { ...part, counted } : part)),
    });

  return (
    <>
      <SheetHeader>
        <SheetTitle>Count shelf B4</SheetTitle>
        <SheetDescription aria-live="polite">
          {done} of {parts.length} done
        </SheetDescription>
        <DoneBar done={done} />
      </SheetHeader>
      <SheetPanel>
        <ul>
          {parts.slice(0, done).map((part) => (
            <CountedPart key={part.id} part={part} />
          ))}
          {parts.slice(done, done + 1).map((part) => (
            <CurrentPart
              key={part.id}
              onCount={(counted) => countPart(part.id, counted)}
              part={part}
            />
          ))}
          {parts.slice(done + 1).map((part) => (
            <WaitingPart key={part.id} part={part} />
          ))}
        </ul>
      </SheetPanel>
      <SheetFooter>
        <Button
          className="w-full"
          onClick={finished ? onFinish : () => onChange({ ...count, done: done + 1 })}
          size="xl"
        >
          {finished ? 'Finish count' : 'Next part'}
        </Button>
      </SheetFooter>
    </>
  );
};

export function Sheet15() {
  const [open, setOpen] = useState(false);
  // Lives outside the popup, so people can close the sheet halfway and go on later.
  const [count, setCount] = useState(firstCount);
  const handleOpenChange = (next: boolean) => {
    setOpen(next);
    setCount(next && isFinished(count) ? firstCount : count);
  };

  return (
    <Sheet onOpenChange={handleOpenChange} open={open}>
      <SheetTrigger render={<Button variant="outline" />}>
        <ClipboardListIcon aria-hidden="true" />
        Count shelf B4
      </SheetTrigger>
      <SheetPopup className="max-w-82">
        <ShelfCount count={count} onChange={setCount} onFinish={() => setOpen(false)} />
      </SheetPopup>
    </Sheet>
  );
}
