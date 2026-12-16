'use client';

import { type RefObject, useEffect, useRef, useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardPanel,
  CardTitle,
} from '@/registry/default/ui/card';
import { Field, FieldDescription, FieldLabel } from '@/registry/default/ui/field';
import { Loader } from '@/registry/default/ui/loader';
import {
  Select,
  SelectItem,
  SelectPopup,
  SelectTrigger,
  SelectValue,
} from '@/registry/default/ui/select';

const freePlaces = ['Hall 1, C3', 'Hall 1, C5', 'Hall 2, A2', 'Hall 2, A6'];
const answerTime = 4000;

// As tall as the four places that come, so the open list keeps its size.
const PlacesOnTheirWay = () => (
  <Loader
    className="h-32 w-full flex-row gap-2 sm:h-28 [&_svg]:text-loader"
    label="Looking for free places"
    showLabel
    size="compact"
  />
);

const LookingNote = () => (
  <>
    <Loader aria-hidden="true" className="text-loader" size="compact" />
    Looking for free places
  </>
);

type NoteProps = { waiting: boolean; missing: boolean };

const PlacesNote = ({ waiting, missing }: NoteProps) => {
  if (waiting) return <LookingNote />;
  if (missing) return <span className="text-destructive-foreground">Pick a place first</span>;
  return `${freePlaces.length} free places`;
};

type PlaceFieldProps = NoteProps & {
  place: string | null;
  trigger: RefObject<HTMLButtonElement | null>;
  onPick: (place: string | null) => void;
  onLookAgain: () => void;
};

const PlaceField = ({ place, waiting, missing, trigger, onPick, onLookAgain }: PlaceFieldProps) => (
  <Field invalid={missing}>
    <FieldLabel>New place</FieldLabel>
    <Select onValueChange={onPick} value={place}>
      <SelectTrigger ref={trigger}>
        <SelectValue placeholder="Pick a place" />
      </SelectTrigger>
      <SelectPopup alignItemWithTrigger={false}>
        {waiting ? (
          <PlacesOnTheirWay />
        ) : (
          freePlaces.map((name) => (
            <SelectItem key={name} value={name}>
              {name}
            </SelectItem>
          ))
        )}
      </SelectPopup>
    </Select>
    <div className="flex w-full items-center justify-between gap-2">
      <FieldDescription aria-live="polite" className="flex items-center gap-2 @max-2xs:min-h-8">
        <PlacesNote missing={missing} waiting={waiting} />
      </FieldDescription>
      <Button
        className="-me-2"
        disabled={waiting}
        focusableWhenDisabled
        onClick={onLookAgain}
        size="xs"
        variant="ghost"
      >
        Look again
      </Button>
    </div>
  </Field>
);

export function Loader13() {
  const [waiting, setWaiting] = useState(true);
  const [place, setPlace] = useState<string | null>(null);
  const [missing, setMissing] = useState(false);
  const [moved, setMoved] = useState<string | null>(null);
  const trigger = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!waiting) return undefined;
    const answer = window.setTimeout(() => setWaiting(false), answerTime);
    return () => window.clearTimeout(answer);
  }, [waiting]);

  const pick = (next: string | null) => {
    setPlace(next);
    setMissing(false);
  };

  const lookAgain = () => {
    pick(null);
    setWaiting(true);
  };

  const cancel = () => {
    pick(null);
    setMoved(null);
  };

  const move = () => {
    setMoved(place);
    setMissing(place === null);
    if (place === null) trigger.current?.focus();
  };

  return (
    <Card className="@container w-full max-w-82">
      <CardHeader>
        <CardTitle>Move rack B2</CardTitle>
        <CardDescription aria-live="polite">
          {moved === null
            ? 'Six devices and their cables move with it.'
            : `Moves to ${moved} with its six devices.`}
        </CardDescription>
      </CardHeader>
      <CardPanel className="pb-6">
        <PlaceField
          missing={missing}
          onLookAgain={lookAgain}
          onPick={pick}
          place={place}
          trigger={trigger}
          waiting={waiting}
        />
      </CardPanel>
      <CardFooter className="justify-end">
        <Button onClick={cancel} variant="outline">
          Cancel
        </Button>
        <Button disabled={waiting} onClick={move}>
          Move
        </Button>
      </CardFooter>
    </Card>
  );
}
