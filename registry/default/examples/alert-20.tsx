'use client';

import { TriangleAlertIcon, ZapIcon } from 'lucide-react';
import { type RefObject, useId, useRef, useState } from 'react';
import { Alert, AlertAction, AlertDescription, AlertTitle } from '@/registry/default/ui/alert';
import { Button } from '@/registry/default/ui/button';
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardPanel,
  CardTitle,
} from '@/registry/default/ui/card';
import { Meter, MeterIndicator, MeterTrack } from '@/registry/default/ui/meter';
import { Radio, RadioGroup } from '@/registry/default/ui/radio-group';

const server = { name: 'SR-440', places: 4, power: 3 };
const limit = 6;

const racks = [
  { id: 'B3', used: 5.6 },
  { id: 'D1', used: 1.2 },
  { id: 'D2', used: 2.4 },
];

type Rack = (typeof racks)[number];

const leftIn = ({ used }: Rack) => limit - used;
const hasRoom = (rack: Rack) => leftIn(rack) >= server.power;
const kilowatts = (power: number) => `${power.toFixed(1)} kW`;

const fitting = racks.filter(hasRoom);
const best = fitting.toSorted((one, other) => one.used - other.used).at(0);

type RackRowProps = { rack: Rack; radio: RefObject<HTMLElement | null> | undefined };

const RackRow = ({ rack, radio }: RackRowProps) => (
  <label className="flex h-14 cursor-pointer items-center gap-3 border-t text-sm first:border-t-0">
    <Radio ref={radio} value={rack.id} />
    <span className="flex-1 whitespace-nowrap font-medium @max-sm:flex-none">Rack {rack.id}</span>
    <Meter
      aria-hidden="true"
      className="w-33 @max-sm:w-auto @max-sm:flex-1 @max-xs:hidden"
      max={limit}
      value={rack.used}
    >
      <MeterTrack className="h-1.5 rounded-full">
        <MeterIndicator
          className={`rounded-full ${hasRoom(rack) ? 'bg-muted-foreground' : 'bg-warning'}`}
        />
      </MeterTrack>
    </Meter>
    <span className="ms-auto w-21 whitespace-nowrap text-end text-muted-foreground tabular-nums">
      {rack.used} of {limit} kW
    </span>
  </label>
);

const wordsFor = (rack: Rack) => {
  const left = leftIn(rack);

  return hasRoom(rack)
    ? {
        title: `Rack ${rack.id} has ${kilowatts(left)} left`,
        text: `With the server ${kilowatts(left - server.power)} stay free`,
      }
    : {
        title: `Rack ${rack.id} has only ${kilowatts(left)} left`,
        text: `${fitting.map(({ id }) => id).join(' and ')} have room for ${server.power} kW`,
      };
};

type PowerNoteProps = {
  rack: Rack;
  refused: boolean;
  takeBest: RefObject<HTMLButtonElement | null>;
  onTakeBest: () => void;
};

const PowerNote = ({ rack, refused, takeBest, onTakeBest }: PowerNoteProps) => {
  const id = useId();
  const { title, text } = wordsFor(rack);
  const full = !hasRoom(rack);
  const fullVariant = refused ? 'error' : 'warning';

  return (
    <Alert aria-live="polite" variant={full ? fullVariant : 'default'}>
      {full ? <TriangleAlertIcon aria-hidden="true" /> : <ZapIcon aria-hidden="true" />}
      <AlertTitle id={id}>{title}</AlertTitle>
      <AlertDescription>{text}</AlertDescription>
      {/* Hidden, not gone, so the note keeps its height on a phone. */}
      <AlertAction className={full ? undefined : 'invisible'}>
        <Button
          aria-describedby={id}
          onClick={onTakeBest}
          ref={takeBest}
          size="xs"
          variant="outline"
        >
          Take {best?.id}
        </Button>
      </AlertAction>
    </Alert>
  );
};

export function Alert20() {
  const [picked, setPicked] = useState('B3');
  const [refused, setRefused] = useState(false);
  const bestRadio = useRef<HTMLElement>(null);
  const takeBest = useRef<HTMLButtonElement>(null);
  const rack = racks.find(({ id }) => id === picked);

  const pick = (id: string) => {
    setPicked(id);
    setRefused(false);
  };

  const pickBest = () => {
    pick(best?.id ?? picked);
    bestRadio.current?.focus();
  };

  const place = () => {
    if (rack === undefined || hasRoom(rack)) return;
    setRefused(true);
    takeBest.current?.focus();
  };

  return (
    <Card className="@container w-full max-w-md">
      <CardHeader>
        <CardTitle>Place the GPU server</CardTitle>
        <CardDescription>
          {server.name} needs {server.places} places and {server.power} kW
        </CardDescription>
      </CardHeader>
      <CardPanel className="flex flex-col gap-2">
        <RadioGroup
          aria-label="Rack for the server"
          className="gap-0"
          onValueChange={(id) => pick(String(id))}
          value={picked}
        >
          {racks.map((option) => (
            <RackRow
              key={option.id}
              rack={option}
              radio={option.id === best?.id ? bestRadio : undefined}
            />
          ))}
        </RadioGroup>
        {rack === undefined ? null : (
          <PowerNote onTakeBest={pickBest} rack={rack} refused={refused} takeBest={takeBest} />
        )}
      </CardPanel>
      <CardFooter>
        <CardDescription>Hall 1, Dublin</CardDescription>
        <Button onClick={place}>Place in {picked}</Button>
      </CardFooter>
    </Card>
  );
}
