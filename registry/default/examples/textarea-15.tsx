'use client';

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
import { Field, FieldDescription, FieldError, FieldLabel } from '@/registry/default/ui/field';
import { Textarea } from '@/registry/default/ui/textarea';

const shortest = 10;

const hintFor = (missing: number, isDeclined: boolean) => {
  if (isDeclined) return 'Sent to Fergal Coffey';
  if (missing > 0) return `At least ${shortest} characters, ${missing} to go`;
  return 'Long enough to send';
};

// The hint and the error share one line, so nothing moves when the words turn red.
const Hint = ({ text, isWrong }: { text: string; isWrong: boolean }) => (
  <div aria-live="polite">
    {isWrong ? <FieldError match>{text}</FieldError> : <FieldDescription>{text}</FieldDescription>}
  </div>
);

export function Textarea15() {
  const [reason, setReason] = useState('No space');
  const [isPressed, setIsPressed] = useState(false);
  const [isDeclined, setIsDeclined] = useState(false);
  const field = useRef<HTMLTextAreaElement>(null);

  const missing = Math.max(0, shortest - reason.trim().length);
  const isWrong = isPressed && missing > 0;

  const decline = () => {
    setIsPressed(true);
    setIsDeclined(missing === 0);
    if (missing > 0) field.current?.focus();
  };

  return (
    <Card className="w-full max-w-100">
      <CardHeader>
        <CardTitle className="text-xl leading-6">Decline PO-48213?</CardTitle>
        <CardDescription>GPU server, 4U · €38,000 · Hartmann</CardDescription>
      </CardHeader>
      <CardPanel>
        <Field invalid={isWrong}>
          <div className="flex w-full flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            <FieldLabel>Why do you decline it?</FieldLabel>
            <FieldDescription>Fergal Coffey reads it</FieldDescription>
          </div>
          <Textarea
            onChange={(event) => setReason(event.target.value)}
            placeholder="e.g. Rack B4 has no free space until March"
            readOnly={isDeclined}
            ref={field}
            value={reason}
          />
          <Hint isWrong={isWrong} text={hintFor(missing, isDeclined)} />
        </Field>
      </CardPanel>
      <CardFooter className="justify-end">
        <Button onClick={() => setIsDeclined(false)} variant="ghost">
          {isDeclined ? 'Undo' : 'Cancel'}
        </Button>
        <Button
          className="min-w-32 sm:min-w-28"
          disabled={isDeclined}
          focusableWhenDisabled
          onClick={decline}
          variant="destructive"
        >
          {isDeclined ? 'Declined' : 'Decline order'}
        </Button>
      </CardFooter>
    </Card>
  );
}
