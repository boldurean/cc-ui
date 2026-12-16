'use client';

import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Card, CardFooter, CardHeader, CardPanel, CardTitle } from '@/registry/default/ui/card';
import { Checkbox } from '@/registry/default/ui/checkbox';
import { Field, FieldError, FieldLabel } from '@/registry/default/ui/field';
import { Form } from '@/registry/default/ui/form';
import { Label } from '@/registry/default/ui/label';
import { Textarea } from '@/registry/default/ui/textarea';

const supplier = 'hartmann@example.com';
const draft = 'New SSD, 960 GB in slot 4 of the server in rack B2. All lights are green.';

const noteFor = (closed: boolean, tell: boolean) => {
  if (!closed) return `Your words go to ${supplier} at once`;
  return tell ? `Sent to ${supplier}` : 'Hartmann was not told';
};

const actionFor = (closed: boolean, tell: boolean) => {
  if (closed) return 'Open again';
  return tell ? 'Close and send' : 'Close ticket';
};

type TellProps = { closed: boolean; tell: boolean; onTell: (tell: boolean) => void };

const TellSupplier = ({ closed, tell, onTell }: TellProps) => (
  <div className="flex flex-col gap-1">
    <Label className="gap-2.5">
      <Checkbox
        aria-describedby="tell-supplier"
        checked={tell}
        disabled={closed}
        onCheckedChange={onTell}
      />
      Tell Hartmann it is fixed
    </Label>
    <p
      aria-live="polite"
      className="ps-7 text-muted-foreground text-xs leading-4 sm:ps-6.5"
      id="tell-supplier"
    >
      {noteFor(closed, tell)}
    </p>
  </div>
);

export function Checkbox11() {
  const [fix, setFix] = useState(draft);
  const [tell, setTell] = useState(false);
  const [closed, setClosed] = useState(false);

  const cancel = () => {
    setFix(draft);
    setTell(false);
  };

  return (
    <Card
      className="@container w-full max-w-lg"
      render={<Form onFormSubmit={() => setClosed(!closed)} />}
    >
      <CardHeader>
        <CardTitle aria-live="polite">
          {closed ? 'INC-2233 is closed' : 'Close INC-2233?'}
        </CardTitle>
      </CardHeader>
      <CardPanel className="flex flex-col gap-1">
        <Field disabled={closed} name="fix">
          <FieldLabel>What fixed it</FieldLabel>
          <Textarea onChange={(event) => setFix(event.target.value)} required value={fix} />
          {/* The line for the message is always there, so the box below keeps its place. */}
          <div className="min-h-4">
            <FieldError>Say in a few words what fixed it</FieldError>
          </div>
        </Field>
        <TellSupplier closed={closed} onTell={setTell} tell={tell} />
      </CardPanel>
      <CardFooter className="justify-end @max-2xs:*:flex-1">
        {!closed && (
          <Button onClick={cancel} variant="ghost">
            Cancel
          </Button>
        )}
        <Button
          className="min-w-35 sm:min-w-32"
          type="submit"
          variant={closed ? 'outline' : 'default'}
        >
          {actionFor(closed, tell)}
        </Button>
      </CardFooter>
    </Card>
  );
}
