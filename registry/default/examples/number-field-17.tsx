'use client';

import { cn } from 'cn';
import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardPanel,
  CardTitle,
} from '@/registry/default/ui/card';
import {
  NumberField,
  NumberFieldDecrement,
  NumberFieldGroup,
  NumberFieldIncrement,
  NumberFieldInput,
} from '@/registry/default/ui/number-field';

const firstPick = { task: 1, name: 'Rail kit, 2U', code: 'RK-220', shelf: 'A1', needed: 6 };
const openPick = { task: 3, name: 'Patch cable, 3 m', code: 'PC-204', shelf: 'B3', needed: 40 };

type Pick = typeof firstPick;

const picks: Pick[] = [
  firstPick,
  { task: 2, name: 'Cage nuts, 100', code: 'CN-018', shelf: 'A4', needed: 8 },
  openPick,
  { task: 4, name: 'Fiber cable, 3 m', code: 'FC-210', shelf: 'B4', needed: 16 },
  { task: 5, name: 'Power cable set', code: 'PW-112', shelf: 'B6', needed: 12 },
  { task: 6, name: 'SSD, 960 GB', code: 'SD-018', shelf: 'C2', needed: 18 },
  { task: 7, name: 'Docking station', code: 'DK-040', shelf: 'C5', needed: 10 },
  { task: 8, name: 'Shelf, 1U', code: 'SH-100', shelf: 'D1', needed: 4 },
  { task: 9, name: 'Rail kit, 1U', code: 'RK-300', shelf: 'D2', needed: 6 },
];

// Skip is there for an empty shelf, so a pick has at least one piece.
const fewest = 1;

const pickAfter = ({ task }: Pick) => picks.find((pick) => pick.task === task + 1) ?? firstPick;

const barLook = (bar: number, task: number) => {
  if (bar < task) return 'bg-primary';
  if (bar === task) return 'bg-primary/40';
  return 'bg-foreground/10';
};

const TaskBars = ({ task }: { task: number }) => (
  <div aria-hidden="true" className="flex gap-1">
    {picks.map((pick) => (
      <span className={cn('h-1 flex-1 rounded-full', barLook(pick.task, task))} key={pick.task} />
    ))}
  </div>
);

const bigButton =
  'size-16 rounded-2xl border border-input bg-popover px-0 shadow-xs/5 not-dark:bg-clip-padding hover:bg-accent/50 dark:bg-input/32 [&_svg]:size-6!';

type CountProps = { pick: Pick; count: number | null; onChange: (count: number | null) => void };

// The group gives up its own edge, because each big button has one.
const BigCount = ({ pick: { name, needed }, count, onChange }: CountProps) => (
  <NumberField
    locale="en"
    max={needed}
    min={fewest}
    onValueChange={onChange}
    onValueCommitted={(next) => onChange(next ?? fewest)}
    value={count}
  >
    <NumberFieldGroup className="items-center border-0 bg-transparent shadow-none before:hidden focus-within:ring-0 dark:bg-transparent">
      <NumberFieldDecrement aria-label={`Decrease ${name}`} className={bigButton} />
      <div className="flex min-w-0 flex-1 flex-col items-center">
        <NumberFieldInput
          aria-label={`${name}, pieces to take out of ${needed}`}
          className="h-12 max-w-20 grow-0 rounded-xl px-0 font-bold text-5xl leading-12 tracking-tight focus-visible:ring-2 focus-visible:ring-ring sm:h-12 sm:leading-12"
        />
        <p className="text-muted-foreground text-sm">of {needed}</p>
      </div>
      <NumberFieldIncrement aria-label={`Increase ${name}`} className={bigButton} />
    </NumberFieldGroup>
  </NumberField>
);

export function NumberField17() {
  const [pick, setPick] = useState(openPick);
  const [count, setCount] = useState<number | null>(24);

  const goOn = () => {
    const next = pickAfter(pick);
    setPick(next);
    setCount(next.needed);
  };

  return (
    <Card className="@container w-full max-w-82">
      <CardHeader aria-live="polite">
        <CardTitle>{pick.name}</CardTitle>
        <CardDescription>
          {pick.code} · shelf {pick.shelf}
        </CardDescription>
        <CardAction className="text-muted-foreground text-sm">
          <p>
            <span className="@max-xs:sr-only">Task </span>
            {pick.task} of {picks.length}
          </p>
        </CardAction>
      </CardHeader>
      <CardPanel className="flex flex-col gap-5">
        <TaskBars task={pick.task} />
        <BigCount count={count} onChange={setCount} pick={pick} />
      </CardPanel>
      <CardFooter>
        <Button className="w-24 @max-xs:w-20" onClick={goOn} size="xl" variant="outline">
          Skip
        </Button>
        <Button className="flex-1 tabular-nums" onClick={goOn} size="xl">
          Take {count ?? fewest}
        </Button>
      </CardFooter>
    </Card>
  );
}
