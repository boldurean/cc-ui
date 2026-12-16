'use client';

import { ArrowRightIcon } from 'lucide-react';
import { useRef, useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardPanel,
  CardTitle,
} from '@/registry/default/ui/card';
import { Checkbox } from '@/registry/default/ui/checkbox';
import { Label } from '@/registry/default/ui/label';

const doubles = [
  { serial: 'SN-7204-4418', shelf: 'B4', newShelf: 'B1' },
  { serial: 'SN-7204-4419', shelf: 'B4', newShelf: 'B1' },
  { serial: 'SN-7204-4423', shelf: 'B4', newShelf: 'B1' },
  { serial: 'SN-7204-4427', shelf: 'B5', newShelf: 'B2' },
  { serial: 'SN-7204-4431', shelf: 'B5', newShelf: 'B2' },
  { serial: 'SN-7204-4436', shelf: 'C1', newShelf: 'B2' },
  { serial: 'SN-7204-4440', shelf: 'C1', newShelf: 'B3' },
];

type Double = (typeof doubles)[number];
type Answer = 'keep' | 'replace';

const sidesOf = ({ shelf, newShelf }: Double) => [
  { name: 'In stock now', place: `Dublin, shelf ${shelf}`, note: 'Counted 2 December' },
  { name: 'In the new list', place: `Leeds, shelf ${newShelf}`, note: 'Sent by Hartmann today' },
];

const sideClass = 'flex min-h-30 flex-1 flex-col gap-0.5 rounded-xl border p-3.5 text-sm leading-5';

const Compare = ({ double }: { double: Double }) => (
  <dl className="relative flex gap-10 @max-md:gap-8 @max-md:flex-col">
    {sidesOf(double).map(({ name, place, note }) => (
      <div className={sideClass} key={name}>
        <dt className="pb-1.5 text-muted-foreground text-xs leading-4">{name}</dt>
        <dd className="font-medium">{place}</dd>
        <dd className="text-muted-foreground">Rack server, 2U</dd>
        <dd className="text-muted-foreground">{note}</dd>
      </div>
    ))}
    <ArrowRightIcon
      aria-hidden="true"
      className="absolute top-1/2 left-1/2 size-4 -translate-1/2 text-muted-foreground @max-md:rotate-90"
    />
  </dl>
);

const Result = ({ answers }: { answers: Answer[] }) => {
  const replaced = answers.filter((answer) => answer === 'replace').length;
  const sides = [
    { name: 'Kept as in stock', count: answers.length - replaced },
    { name: 'Replaced by the new list', count: replaced },
  ];

  return (
    <dl className="flex gap-10 @max-md:gap-8 @max-md:flex-col">
      {sides.map(({ name, count }) => (
        <div className={sideClass} key={name}>
          <dt className="pb-1.5 text-muted-foreground text-xs leading-4">{name}</dt>
          <dd className="font-semibold text-2xl tabular-nums leading-8">{count}</dd>
        </div>
      ))}
    </dl>
  );
};

export function Checkbox17() {
  const main = useRef<HTMLButtonElement>(null);
  const [same, setSame] = useState(true);
  const [answers, setAnswers] = useState<Answer[]>([]);
  const double = doubles.at(answers.length);
  const left = doubles.length - answers.length;
  const many = same && left > 1;
  const reach = many ? `all ${left}` : 'it';

  const settle = (answer: Answer) => {
    setAnswers([...answers, ...Array.from({ length: many ? left : 1 }, () => answer)]);
    // The other button goes after the last answer, so the focus moves to the one that stays.
    if (many || left === 1) main.current?.focus();
  };

  return (
    <Card className="@container w-full max-w-xl">
      <CardHeader aria-live="polite">
        <CardTitle>{double ? 'This serial is in stock already' : 'All 7 are settled'}</CardTitle>
        <CardDescription>
          {double
            ? `${double.serial} is one of 7 that came up twice.`
            : 'No other serial came up twice.'}
        </CardDescription>
      </CardHeader>
      <CardPanel>{double ? <Compare double={double} /> : <Result answers={answers} />}</CardPanel>
      <CardFooter className="@max-md:flex-wrap @max-md:*:data-[slot=button]:flex-1">
        <div className="flex-1 px-3 @max-md:basis-full @max-md:py-2">
          <Label className={`gap-2.5 font-normal ${left > 1 ? '' : 'invisible'}`}>
            <Checkbox checked={same} onCheckedChange={setSame} />
            Do the same for the other {left - 1}
          </Label>
        </div>
        {double && (
          <Button className="min-w-24" onClick={() => settle('keep')} variant="outline">
            Keep {reach}
          </Button>
        )}
        <Button
          className="min-w-28"
          onClick={() => (double ? settle('replace') : setAnswers([]))}
          ref={main}
          variant={double ? 'default' : 'outline'}
        >
          {double ? `Replace ${reach}` : 'Start again'}
        </Button>
      </CardFooter>
    </Card>
  );
}
