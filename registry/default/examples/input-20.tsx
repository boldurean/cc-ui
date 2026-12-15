'use client';

import { CheckIcon } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Card, CardAction, CardHeader, CardPanel, CardTitle } from '@/registry/default/ui/card';
import { Field, FieldDescription, FieldLabel } from '@/registry/default/ui/field';
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/registry/default/ui/input-group';
import { Spinner } from '@/registry/default/ui/spinner';

const SavedMark = ({ saved }: { saved: boolean }) => (
  <span
    aria-live="polite"
    className={`flex items-center gap-1.5 font-medium text-xs ${saved ? 'text-success-foreground' : 'text-muted-foreground'}`}
  >
    {saved ? <CheckIcon aria-hidden="true" className="size-3.5" /> : <Spinner aria-hidden="true" />}
    <span className="@max-sm:sr-only">{saved ? 'Saved' : 'Saving'}</span>
  </span>
);

export function Input20() {
  const [note, setNote] = useState('Use the back door, the front is closed');
  const [stored, setStored] = useState(note);

  // Saves once the typing has stopped for a moment.
  useEffect(() => {
    if (note === stored) return undefined;
    const timer = window.setTimeout(() => setStored(note), 900);
    return () => window.clearTimeout(timer);
  }, [note, stored]);

  return (
    <Card className="@container w-full max-w-md">
      <CardHeader>
        <CardTitle>Visit to Dublin</CardTitle>
        <CardAction className="text-muted-foreground text-sm">Arrives 11:15</CardAction>
      </CardHeader>
      <CardPanel>
        <Field>
          <FieldLabel>Note for the engineer</FieldLabel>
          <InputGroup>
            <InputGroupInput autoComplete="off" onValueChange={setNote} value={note} />
            <InputGroupAddon align="inline-end">
              <SavedMark saved={note === stored} />
            </InputGroupAddon>
          </InputGroup>
          <FieldDescription>Omar sees it on his phone right away</FieldDescription>
        </Field>
      </CardPanel>
    </Card>
  );
}
